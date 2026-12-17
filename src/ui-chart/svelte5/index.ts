// The single entry of a Svelte 5 app for the charts: `register()` registers the chart elements under their default
// names and the same import brings the typings of `<linechart>`, `<piechart>`...
// The `references` bring in the `svelteNative.JSX` types declared below, and `svelteNative.JSX.CanvasAttributes`
// (the base of the charts, they are canvas views): an `import type {}` would be dropped by the declaration emit.
/// <reference types="@nativescript-community/svelte-native" preserve="true" />
/// <reference types="@nativescript-community/ui-canvas/svelte5" preserve="true" />
import { registerNativeViewElement } from '@nativescript-community/svelte-native/dom';
import type { EventData } from '@nativescript/core';
import type { BarChart, BarChartProperties } from '../charts/BarChart';
import type { BarLineChartProperties } from '../charts/BarLineChartBase';
import type { BubbleChart, BubbleChartProperties } from '../charts/BubbleChart';
import type { CandleStickChart, CandleStickChartProperties } from '../charts/CandleStickChart';
import type { Chart, ChartGestureEventData, ChartPostDrawEventData, ChartProperties, ChartTapEventData, ChartTranslateEventData, ChartZoomEventData, HighlightEventData } from '../charts/Chart';
import type { CombinedChart, CombinedChartProperties } from '../charts/CombinedChart';
import type { HorizontalBarChart } from '../charts/HorizontalBarChart';
import type { LineChart, LineChartProperties } from '../charts/LineChart';
import type { PieChart, PieChartProperties } from '../charts/PieChart';
import type { PieRadarChartProperties } from '../charts/PieRadarChartBase';
import type { RadarChart, RadarChartProperties } from '../charts/RadarChart';
import type { ScatterChart, ScatterChartProperties } from '../charts/ScatterChart';

// The elements are resolved lazily: a chart is only loaded when its tag is used. The same name with another case is the
// same element (svelte-native lowercases the names), and another name is registered the same way, see the readme.
export function register() {
    registerNativeViewElement('linechart', () => require('../charts/LineChart').LineChart);
    registerNativeViewElement('scatterchart', () => require('../charts/ScatterChart').ScatterChart);
    registerNativeViewElement('combinedchart', () => require('../charts/CombinedChart').CombinedChart);
    registerNativeViewElement('barchart', () => require('../charts/BarChart').BarChart);
    registerNativeViewElement('horizontalbarchart', () => require('../charts/HorizontalBarChart').HorizontalBarChart);
    registerNativeViewElement('bubblechart', () => require('../charts/BubbleChart').BubbleChart);
    registerNativeViewElement('candlestickchart', () => require('../charts/CandleStickChart').CandleStickChart);
    registerNativeViewElement('piechart', () => require('../charts/PieChart').PieChart);
    registerNativeViewElement('radarchart', () => require('../charts/RadarChart').RadarChart);
}

// A chart raises its own `tap`, `pan`... events with its own data instead of the view gesture ones, and its gesture
// options are the object of the chart class (not the `(view, tag, rootTag) => options` function): the chart types
// these attributes again itself, so they are left out of the base ones.
type ChartGestureOptionsAttributes = 'panGestureOptions' | 'tapGestureOptions' | 'doubleTapGestureOptions' | 'pinchGestureOptions' | 'rotationGestureOptions';
type BarLineChartGestureEvents = 'on:tap' | 'ontap' | 'on:doubleTap' | 'ondoubleTap' | 'ondoubletap' | 'on:pan' | 'onpan' | 'on:pinch' | 'onpinch';
type PieRadarChartGestureEvents = 'on:tap' | 'ontap';

declare global {
    namespace svelteNative.JSX {
        interface ChartAttributes
            extends Omit<CanvasAttributes, ChartGestureOptionsAttributes>,
                Partial<ChartProperties>,
                // declared by the chart class, not in `ChartProperties`
                Partial<Pick<Chart<any, any, any>, ChartGestureOptionsAttributes>> {
            'on:highlight'?: (args: HighlightEventData) => void;
            'on:postDraw'?: (args: ChartPostDrawEventData) => void;
            'on:sizeChanged'?: (args: EventData) => void;
        }
        // line, bar, scatter, bubble, candlestick and combined
        interface BarLineChartAttributes extends Omit<ChartAttributes, BarLineChartGestureEvents>, Partial<BarLineChartProperties> {
            'on:zoom'?: (args: ChartZoomEventData) => void;
            'on:translate'?: (args: ChartTranslateEventData) => void;
            'on:pan'?: (args: ChartGestureEventData) => void;
            'on:pinch'?: (args: ChartGestureEventData) => void;
            'on:tap'?: (args: ChartTapEventData) => void;
            'on:doubleTap'?: (args: ChartTapEventData) => void;
            'on:firstOffsetsCalculated'?: (args: EventData) => void;
        }
        // pie and radar
        interface PieRadarChartAttributes extends Omit<ChartAttributes, PieRadarChartGestureEvents>, Partial<PieRadarChartProperties> {
            'on:tap'?: (args: ChartTapEventData) => void;
            'on:rotate'?: (args: ChartGestureEventData) => void;
        }

        interface LineChartAttributes extends BarLineChartAttributes, Partial<LineChartProperties> {
            data?: LineChart['data'];
        }
        interface ScatterChartAttributes extends BarLineChartAttributes, Partial<ScatterChartProperties> {
            data?: ScatterChart['data'];
        }
        interface CombinedChartAttributes extends BarLineChartAttributes, Partial<CombinedChartProperties> {
            data?: CombinedChart['data'];
        }
        interface BarChartAttributes extends BarLineChartAttributes, Partial<BarChartProperties> {
            data?: BarChart['data'];
        }
        interface HorizontalBarChartAttributes extends BarLineChartAttributes, Partial<BarChartProperties> {
            data?: HorizontalBarChart['data'];
        }
        interface BubbleChartAttributes extends BarLineChartAttributes, Partial<BubbleChartProperties> {
            data?: BubbleChart['data'];
        }
        interface CandleStickChartAttributes extends BarLineChartAttributes, Partial<CandleStickChartProperties> {
            data?: CandleStickChart['data'];
        }
        interface PieChartAttributes extends PieRadarChartAttributes, Partial<PieChartProperties> {
            data?: PieChart['data'];
        }
        interface RadarChartAttributes extends PieRadarChartAttributes, Partial<RadarChartProperties> {
            data?: RadarChart['data'];
        }

        interface IntrinsicElements {
            linechart: LineChartAttributes;
            scatterchart: ScatterChartAttributes;
            combinedchart: CombinedChartAttributes;
            barchart: BarChartAttributes;
            horizontalbarchart: HorizontalBarChartAttributes;
            bubblechart: BubbleChartAttributes;
            candlestickchart: CandleStickChartAttributes;
            piechart: PieChartAttributes;
            radarchart: RadarChartAttributes;
        }
    }
}

// to type a chart registered under another name, see the readme
export type ChartAttributes = svelteNative.JSX.ChartAttributes;
export type BarLineChartAttributes = svelteNative.JSX.BarLineChartAttributes;
export type PieRadarChartAttributes = svelteNative.JSX.PieRadarChartAttributes;
export type LineChartAttributes = svelteNative.JSX.LineChartAttributes;
export type ScatterChartAttributes = svelteNative.JSX.ScatterChartAttributes;
export type CombinedChartAttributes = svelteNative.JSX.CombinedChartAttributes;
export type BarChartAttributes = svelteNative.JSX.BarChartAttributes;
export type HorizontalBarChartAttributes = svelteNative.JSX.HorizontalBarChartAttributes;
export type BubbleChartAttributes = svelteNative.JSX.BubbleChartAttributes;
export type CandleStickChartAttributes = svelteNative.JSX.CandleStickChartAttributes;
export type PieChartAttributes = svelteNative.JSX.PieChartAttributes;
export type RadarChartAttributes = svelteNative.JSX.RadarChartAttributes;
