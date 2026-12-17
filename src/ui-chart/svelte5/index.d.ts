// Types only: the chart elements for svelte-check with Svelte 5. An app only has to import this entry
// (`import type {} from '@nativescript-community/ui-chart/svelte5'`) to get `<linechart>`, `<piechart>`...
// The attributes are the `*Properties` interfaces of the plugin, this file only adds what a template writes
// differently from the class: the `on:event` callbacks.
import type { EventData } from '@nativescript/core';
// brings in the `svelteNative.JSX` types declared below
import type {} from '@nativescript-community/svelte-native';
// `svelteNative.JSX.CanvasAttributes`, the base of the charts (they are canvas views)
import type {} from '@nativescript-community/ui-canvas/svelte5';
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
