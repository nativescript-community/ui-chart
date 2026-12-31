export { BarChart } from './charts/BarChart';
export { HorizontalBarChart } from './charts/HorizontalBarChart';
export { LineChart } from './charts/LineChart';
export { PieChart } from './charts/PieChart';
export { RadarChart } from './charts/RadarChart';
export { ScatterChart } from './charts/ScatterChart';
export { BubbleChart } from './charts/BubbleChart';
export { CandleStickChart } from './charts/CandleStickChart';
export { CombinedChart } from './charts/CombinedChart';
export type {
    ChartDrawEventData,
    ChartEventData,
    ChartGestureData,
    ChartGestureEventData,
    ChartPostDrawEventData,
    ChartProperties,
    ChartTapEventData,
    ChartTranslateEventData,
    ChartZoomEventData,
    HighlightEventData
} from './charts/Chart';
export type { ChartCustomRenderer, ChartDrawHighlightFunction } from './renderer/ChartCustomRenderer';
export type { FillGradient, FillShaderFactory } from './interfaces/datasets/IDataSet';
export type { BarLineChartProperties } from './charts/BarLineChartBase';
export type { PieRadarChartProperties } from './charts/PieRadarChartBase';
export type { BarChartProperties } from './charts/BarChart';
export type { BubbleChartProperties } from './charts/BubbleChart';
export type { CandleStickChartProperties } from './charts/CandleStickChart';
export type { CombinedChartProperties } from './charts/CombinedChart';
export type { LineChartProperties } from './charts/LineChart';
export type { PieChartProperties } from './charts/PieChart';
export type { RadarChartProperties } from './charts/RadarChart';
export type { ScatterChartProperties } from './charts/ScatterChart';
import { install as installGestures } from '@nativescript-community/gesturehandler';

export { ChartTraceCategory } from './utils/Utils';
export function install() {
    installGestures();
}
