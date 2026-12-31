import type { CustomRenderer as BubbleCustomRenderer } from '../charts/BubbleChart';
import type { CustomRenderer as BarCustomRenderer } from '../charts/BarChart';
import type { CustomRenderer as CandleStickCustomRenderer } from '../charts/CandleStickChart';
import type { CustomRenderer as LineCustomRenderer } from '../charts/LineChart';
import type { CustomRenderer as PieCustomRenderer } from '../charts/PieChart';
import type { CustomRenderer as RadarCustomRenderer } from '../charts/RadarChart';
import type { CustomRenderer as ScatterCustomRenderer } from '../charts/ScatterChart';
import type { BaseCustomRenderer } from './DataRenderer';

/**
 * The `drawHighlight` of any chart. Its arguments depend on what the chart draws a highlight with, so this is the union
 * of the functions of the charts (`LineChart`: `(c, e, set, paint)`, `BarChart`: `(c, e, left, top, right, bottom, paint)`...).
 * A chart only ever calls its own form.
 */
export type ChartDrawHighlightFunction =
    | LineCustomRenderer['drawHighlight']
    | BarCustomRenderer['drawHighlight']
    | CandleStickCustomRenderer['drawHighlight']
    | ScatterCustomRenderer['drawHighlight']
    | BubbleCustomRenderer['drawHighlight']
    | RadarCustomRenderer['drawHighlight']
    | PieCustomRenderer['drawHighlight'];

/**
 * The custom renderer of every chart (`chart.customRenderer`): all the hooks of all the chart types, each chart calling only its own.
 * Being one type for every chart class, it can be assigned through a union of charts (`BarChart | LineChart`).
 * The `CustomRenderer` exported by each chart module is the exact type of that chart; it is assignable to this one.
 */
export interface ChartCustomRenderer
    extends BaseCustomRenderer,
        Omit<LineCustomRenderer, 'drawHighlight'>,
        Omit<BarCustomRenderer, 'drawHighlight'>,
        Omit<CandleStickCustomRenderer, 'drawHighlight'>,
        Omit<ScatterCustomRenderer, 'drawHighlight'>,
        Omit<BubbleCustomRenderer, 'drawHighlight'>,
        Omit<RadarCustomRenderer, 'drawHighlight'>,
        Omit<PieCustomRenderer, 'drawHighlight'> {
    drawHighlight?: ChartDrawHighlightFunction;
}
