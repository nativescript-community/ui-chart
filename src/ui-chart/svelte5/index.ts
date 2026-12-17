// The single entry of a Svelte 5 app for the charts: `register()` registers the chart elements under their default
// names and the same import brings the typings of `<linechart>`, `<piechart>`...
// The `references` bring in the `svelteNative.JSX` types declared below, and `svelteNative.JSX.CanvasAttributes`
// (the base of the charts, they are canvas views): an `import type {}` would be dropped by the declaration emit.
/// <reference types="@nativescript-community/svelte-native" preserve="true" />
/// <reference types="@nativescript-community/ui-canvas/svelte5" preserve="true" />
import { registerNativeViewElement } from '@nativescript-community/svelte-native/dom';
import type { BarChart, BarChartProperties } from '../charts/BarChart';
import type { BarLineChartBase, BarLineChartProperties } from '../charts/BarLineChartBase';
import type { BubbleChart, BubbleChartProperties } from '../charts/BubbleChart';
import type { CandleStickChart, CandleStickChartProperties } from '../charts/CandleStickChart';
import type { Chart, ChartDrawEventData, ChartEventData, ChartGestureEventData, ChartPostDrawEventData, ChartProperties, ChartTapEventData, ChartTranslateEventData, ChartZoomEventData, HighlightEventData } from '../charts/Chart';
import type { CombinedChart, CombinedChartProperties } from '../charts/CombinedChart';
import type { HorizontalBarChart } from '../charts/HorizontalBarChart';
import type { LineChart, LineChartProperties } from '../charts/LineChart';
import type { PieChart, PieChartProperties } from '../charts/PieChart';
import type { PieRadarChartBase, PieRadarChartProperties } from '../charts/PieRadarChartBase';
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
// `draw` and `layoutChanged` are the canvas / view events, typed again with the chart as `object`.
type ChartGestureOptionsAttributes = 'panGestureOptions' | 'tapGestureOptions' | 'doubleTapGestureOptions' | 'pinchGestureOptions' | 'rotationGestureOptions';
type ChartViewEvents = 'on:draw' | 'ondraw' | 'on:layoutChanged' | 'onlayoutChanged';
type BarLineChartGestureEvents = 'on:tap' | 'ontap' | 'on:doubleTap' | 'ondoubleTap' | 'ondoubletap' | 'on:pan' | 'onpan' | 'on:pinch' | 'onpinch';
type PieRadarChartGestureEvents = 'on:tap' | 'ontap';

// Each event is declared twice, `on:name` and `onname`, like the view events of svelte-native.
type EventHandlers<Events> = { [Name in keyof Events & string as `on:${Name}` | `on${Name}`]?: (args: Events[Name]) => void };

type AnyChart = Chart<any, any, any>;
type ChartEvents<Instance extends AnyChart> = {
    draw: ChartDrawEventData<Instance>;
    postDraw: ChartPostDrawEventData<Instance>;
    highlight: HighlightEventData<Instance>;
    sizeChanged: ChartEventData<Instance>;
    layoutChanged: ChartEventData<Instance>;
};
type BarLineChartEvents<Instance extends AnyChart> = {
    zoom: ChartZoomEventData<Instance>;
    translate: ChartTranslateEventData<Instance>;
    pan: ChartGestureEventData<Instance>;
    pinch: ChartGestureEventData<Instance>;
    tap: ChartTapEventData<Instance>;
    doubleTap: ChartTapEventData<Instance>;
    doubletap: ChartTapEventData<Instance>;
    firstOffsetsCalculated: ChartEventData<Instance>;
};
type PieRadarChartEvents<Instance extends AnyChart> = {
    tap: ChartTapEventData<Instance>;
    rotate: ChartGestureEventData<Instance>;
};

declare global {
    namespace svelteNative.JSX {
        // `Instance` is the class of the chart: it types the `object` of the events
        interface ChartAttributes<Instance extends AnyChart = AnyChart>
            extends Omit<CanvasAttributes, ChartGestureOptionsAttributes | ChartViewEvents>,
                Partial<ChartProperties>,
                // declared by the chart class, not in `ChartProperties`
                Partial<Pick<AnyChart, ChartGestureOptionsAttributes>>,
                EventHandlers<ChartEvents<Instance>> {}
        // line, bar, scatter, bubble, candlestick and combined
        interface BarLineChartAttributes<Instance extends BarLineChartBase<any, any, any> = BarLineChartBase<any, any, any>>
            extends Omit<ChartAttributes<Instance>, BarLineChartGestureEvents>,
                Partial<BarLineChartProperties>,
                EventHandlers<BarLineChartEvents<Instance>> {}
        // pie and radar
        interface PieRadarChartAttributes<Instance extends PieRadarChartBase<any, any, any> = PieRadarChartBase<any, any, any>>
            extends Omit<ChartAttributes<Instance>, PieRadarChartGestureEvents>,
                Partial<PieRadarChartProperties>,
                EventHandlers<PieRadarChartEvents<Instance>> {}

        interface LineChartAttributes extends BarLineChartAttributes<LineChart>, Partial<LineChartProperties> {
            data?: LineChart['data'];
        }
        interface ScatterChartAttributes extends BarLineChartAttributes<ScatterChart>, Partial<ScatterChartProperties> {
            data?: ScatterChart['data'];
        }
        interface CombinedChartAttributes extends BarLineChartAttributes<CombinedChart>, Partial<CombinedChartProperties> {
            data?: CombinedChart['data'];
        }
        interface BarChartAttributes extends BarLineChartAttributes<BarChart>, Partial<BarChartProperties> {
            data?: BarChart['data'];
        }
        interface HorizontalBarChartAttributes extends BarLineChartAttributes<HorizontalBarChart>, Partial<BarChartProperties> {
            data?: HorizontalBarChart['data'];
        }
        interface BubbleChartAttributes extends BarLineChartAttributes<BubbleChart>, Partial<BubbleChartProperties> {
            data?: BubbleChart['data'];
        }
        interface CandleStickChartAttributes extends BarLineChartAttributes<CandleStickChart>, Partial<CandleStickChartProperties> {
            data?: CandleStickChart['data'];
        }
        interface PieChartAttributes extends PieRadarChartAttributes<PieChart>, Partial<PieChartProperties> {
            data?: PieChart['data'];
        }
        interface RadarChartAttributes extends PieRadarChartAttributes<RadarChart>, Partial<RadarChartProperties> {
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
export type ChartAttributes<Instance extends AnyChart = AnyChart> = svelteNative.JSX.ChartAttributes<Instance>;
export type BarLineChartAttributes<Instance extends BarLineChartBase<any, any, any> = BarLineChartBase<any, any, any>> = svelteNative.JSX.BarLineChartAttributes<Instance>;
export type PieRadarChartAttributes<Instance extends PieRadarChartBase<any, any, any> = PieRadarChartBase<any, any, any>> = svelteNative.JSX.PieRadarChartAttributes<Instance>;
export type LineChartAttributes = svelteNative.JSX.LineChartAttributes;
export type ScatterChartAttributes = svelteNative.JSX.ScatterChartAttributes;
export type CombinedChartAttributes = svelteNative.JSX.CombinedChartAttributes;
export type BarChartAttributes = svelteNative.JSX.BarChartAttributes;
export type HorizontalBarChartAttributes = svelteNative.JSX.HorizontalBarChartAttributes;
export type BubbleChartAttributes = svelteNative.JSX.BubbleChartAttributes;
export type CandleStickChartAttributes = svelteNative.JSX.CandleStickChartAttributes;
export type PieChartAttributes = svelteNative.JSX.PieChartAttributes;
export type RadarChartAttributes = svelteNative.JSX.RadarChartAttributes;
