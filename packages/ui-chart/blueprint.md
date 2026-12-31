{{ load:../../tools/readme/edit-warning.md }}
{{ template:title }}
{{ template:badges }}
{{ template:description }}

{{ template:toc }}


## Installation

-   `tns plugin add @nativescript-community/ui-chart`

---

## Migration to 2.x

In 2.x most methods like `setColor`/`getColor` have been changed to properties like `color`
You can either to it manually and update them all (you should get tsc errors for removed or renamed methods), or you can use a regexp like `/set([A-Z])(\w*?)\(/` to search and replace (first group should be lowercase in the replace) with something like `\L$1$2=(`
Then use typings to fix potential name change

## Usage

For gestures to work, make sure to add the following code block inside main application file (e.g. app.ts):

```typescript
import { install } from '@nativescript-community/ui-chart';
install();
```

You can also check [Wiki](https://github.com/nativescript-community/ui-chart/wiki) for any useful material.

## Plain NativeScript

<span style="color:red">IMPORTANT: </span>Make sure you include `xmlns:ch="@nativescript-community/ui-chart"` on the Page element.

### XML

```XML
<Page xmlns="http://schemas.nativescript.org/tns.xsd" xmlns:ch="@nativescript-community/ui-chart">
    <ScrollView>
        <StackLayout>
            <Label text="Line Chart" fontSize="20"/>
            <ch:LineChart id="line-chart" backgroundColor="lightgray" width="300" height="350" loaded="onLineChartLoaded"/>
        </StackLayout>
    </ScrollView>
</Page>
```

### TypeScript

```typescript
import { LineChart } from '@nativescript-community/ui-chart/charts/LineChart';
import { LineDataSet } from '@nativescript-community/ui-chart/data/LineDataSet';
import { LineData } from '@nativescript-community/ui-chart/data/LineData';

export function onLineChartLoaded(args) {
    const chart = args.object as LineChart;

    chart.dragEnabled = true;
    chart.scaleEnabled = true;

    const data = new Array(500).fill(0).map((v, i) => ({
        index: i,
        value: Math.random() * 1,
    }));

    const sets = [];
    const set = new LineDataSet(data, 'Legend Label', 'index', 'value');
    set.color = 'blue';
    sets.push(set);

    // Create a data object with the data sets
    const ld = new LineData(sets);

    // Set data
    chart.data = ld;
}
```

## NativeScript + Vue

```javascript
Vue.registerElement('LineChart', () => require('@nativescript-community/ui-chart').LineChart);
```

```html
<LineChart ref="chart" width="300" height="400" @loaded="onChartLoaded"> </LineChart>
```

```javascript
import { LineChart } from '@nativescript-community/ui-chart/charts/LineChart';
import { LineDataSet } from '@nativescript-community/ui-chart/data/LineDataSet';
import { LineData } from '@nativescript-community/ui-chart/data/LineData';
```

```javascript
onChartLoaded() {
    const chart = this.$refs.chart['nativeView'] as LineChart;
    chart.backgroundColor = 'white';

    chart.drawGridBackground = false;

    // enable scaling and dragging
    chart.dragEnabled = true;
    chart.scaleEnabled = true;

    // force pinch zoom along both axis
    chart.petPinchZoomEnabled = true;

    // disable dual axis (only use LEFT axis)
    chart.axisRight.enabled = false;

    const myData = new Array(500).fill(0).map((v, i) => ({
        index: i,
        value: Math.random() * 1,
    }));

    const sets = [];
    const set = new LineDataSet(myData, 'Legend Label', 'index', 'value');
    set.setColor('blue');
    sets.push(set);

    // Create a data object with the data sets
    const ld = new LineData(sets);

    // Set data
    chart.data = ld;
}
```

## NativeScript + Angular
Register the element in app.module.ts
```javascript
registerElement('LineChart', () => require('@nativescript-community/ui-chart').LineChart);
```

```html
<LineChart width="300" height="400" (loaded)="onChartLoaded($event)"> </LineChart>
```

```javascript
import { LineChart } from '@nativescript-community/ui-chart/charts/LineChart';
import { LineDataSet } from '@nativescript-community/ui-chart/data/LineDataSet';
import { LineData } from '@nativescript-community/ui-chart/data/LineData';
```

```javascript
onChartLoaded(args) {
    const chart = args.object as LineChart;
    chart.backgroundColor = 'white';

    chart.drawGridBackground = false;

    // enable scaling and dragging
    chart.dragEnabled = true;
    chart.scaleEnabled = true;

    // force pinch zoom along both axis
    chart.petPinchZoomEnabled = true;

    // disable dual axis (only use LEFT axis)
    chart.axisRight.enabled = false;

    const myData = new Array(500).fill(0).map((v, i) => ({
        index: i,
        value: Math.random() * 1,
    }));

    const sets = [];
    const set = new LineDataSet(myData, 'Legend Label', 'index', 'value');
    set.color = 'blue';
    sets.push(set);

    // Create a data object with the data sets
    const ld = new LineData(sets);

    // Set data
    chart.data = ld;
}
```

## NativeScript + Svelte 5
The `svelte5` entry registers the chart elements and types their attributes: one import is enough (it needs `@nativescript-community/svelte-native` 5).
```ts
// app/main.ts
import { register as registerCharts } from '@nativescript-community/ui-chart/svelte5';

registerCharts();
```
`register()` registers `linechart`, `scatterchart`, `combinedchart`, `barchart`, `horizontalbarchart`, `bubblechart`, `candlestickchart`, `piechart` and `radarchart`. A chart is only loaded when its tag is used. svelte-check then knows the attributes and the events of each tag:
```svelte
<linechart dragDecelerationEnabled={false} onhighlight={(event) => console.log(event.highlight)} onzoom={(event) => console.log(event.scaleX)} />
```

**Another tag name**
To use another name, register it yourself and type it with the attributes of the chart (`LineChartAttributes`, `ScatterChartAttributes`, `CombinedChartAttributes`, `BarChartAttributes`, `HorizontalBarChartAttributes`, `BubbleChartAttributes`, `CandleStickChartAttributes`, `PieChartAttributes` or `RadarChartAttributes`), in a `.ts` file of your project, for example `main.ts`:
```ts
import { registerNativeViewElement } from '@nativescript-community/svelte-native/dom';
import type { LineChartAttributes } from '@nativescript-community/ui-chart/svelte5';

registerNativeViewElement('mychart', () => require('@nativescript-community/ui-chart/charts/LineChart').LineChart);

declare global {
    namespace svelteNative.JSX {
        interface IntrinsicElements {
            mychart: LineChartAttributes;
        }
    }
}
```
svelte-native lowercases the name it registers, so at runtime `<mychart>` and `<myChart>` are the same element. svelte-check looks the tag up as you write it in the template: a key is accepted as written and in lowercase, so declaring `myChart` types both `<myChart>` and `<mychart>`, but declaring `mychart` does not type `<myChart>`. Declare the key as you write the tag.

## Fill gradients, custom renderers and releasing a chart

A fill that depends on the size of the plot (a gradient from the top of the plot to its foot) is a `fillGradient` of the data set, made when the data set is drawn:

```typescript
set.drawFilledEnabled = true;
set.fillColor = '#2a9d8f'; // used until the plot has a size
set.fillGradient = { colors: ['#782a9d8f', '#002a9d8f'] }; // top of the plot to its foot, `direction: 'horizontal'` for left to right
// or any shader, made at each draw with the chart that draws:
set.fillShader = (chart) => new LinearGradient(0, chart.viewPortHandler.contentTop, 0, chart.viewPortHandler.contentBottom, [...], [0, 1], TileMode.CLAMP);
```

`chart.customRenderer` has the same type (`ChartCustomRenderer`) on every chart, so it can be set through a `BarChart | LineChart`. Each chart only calls the hooks of its type (the arguments of `drawHighlight` are the ones of the chart: `(c, e, set, paint)` for a line, `(c, e, left, top, right, bottom, paint)` for a bar...).

When the native view of a chart is disposed (the view is unloaded) the chart lets go of its `data`, its highlights and its custom renderers (`releaseOnDispose`, true by default), so nothing keeps the view alive: no need to set them to `null` by hand. If a view can be loaded again, set its `data` again. `chart.releaseOnDispose = false` keeps them.

## About

This plugin is based on [MPAndroidChart](https://github.com/PhilJay/MPAndroidChart), a powerful & easy to use chart library. Therefore, special thanks goes to Philipp Jahoda, the creator of [MPAndroidChart](https://github.com/PhilJay/MPAndroidChart) and the rest of his team.

Instead of directly importing existing native libraries, this library has been rewritten in TypeScript, using [@nativescript-community/ui-canvas](https://github.com/nativescript-community/ui-canvas) plugin API as a basis. Plugin 'ui-canvas' is an extremely powerful tool that converts Android Native Canvas API to a cross-platform API for NativeScript framework. In few words, 'ui-chart' has the same code-base for both Android and iOS.

Additionally, [@nativescript-community/gesturehandler](https://github.com/nativescript-community/gesturehandler) plugin is used for handling chart gestures.

In short, these are the benefits of rewriting library into a NativeScript plugin:

-   Same codebase for Android and iOS. Makes maintaining the library very easy.
-   Smaller apps size because there are no native libs or native frameworks to consume space. All done with the power of {N}

Originally, the main goal was to prevent the need for marshalling all datasets. This is extremely heavy, costly and unnecessary!

Upon running demo samples, one can conclude it is the fastest drawing library, in comparison to `nativescript-ui-chart` and `nativescript-mpchart`.

That is because:

-   It does not marshal or recreate any subset of the data sets, but directly uses the provided array instead
-   It can share the same data array between multiple datasets
-   It can still use the power of native arrays to NOT marshal arrays of positions while drawing lines with [@nativescript-community/ui-canvas](https://github.com/nativescript-community/ui-canvas)

### Examples:

- [Basic](demo-snippets/vue/Basic.vue)
- [Basic](demo-snippets/vue/BubbleChart.vue)
- [Basic](demo-snippets/vue/CandleStickChart.vue)
- [Basic](demo-snippets/vue/CombinedChart.vue)
- [Basic](demo-snippets/vue/NSChart.vue)
- [Basic](demo-snippets/vue/PieChart.vue)
- [Basic](demo-snippets/vue/Realtime.vue)
- [Basic](demo-snippets/vue/ScatterPlot.vue)

{{ load:../../tools/readme/demos-and-development.md }}
{{ load:../../tools/readme/questions.md }}