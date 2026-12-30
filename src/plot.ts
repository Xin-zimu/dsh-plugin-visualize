/** Trusted frame code, embedded in the same closure as bind and fontsReady. */
export const plotScript = String.raw`
function plot(target, options) {
  var root = typeof target === 'string' ? document.querySelector(target) : target;
  var x = options.x, y = options.y;
  function span(axis) {
    var range = axis.domain;
    var length = range[1] - range[0];
    if (!Number.isFinite(range[0]) || !Number.isFinite(range[1]) || !Number.isFinite(length) || length <= 0)
      throw new RangeError('plot domains must be finite and increasing');
    return length;
  }
  var dx = span(x), dy = span(y);
  function element(parent, tag, attrs, text) {
    var node = document.createElementNS('http://www.w3.org/2000/svg', tag);
    Object.keys(attrs).forEach(function (key) { node.setAttribute(key, attrs[key]); });
    if (text) node.textContent = text;
    parent.appendChild(node);
    return node;
  }
  var svg = element(root, 'svg', { role: 'img', width: '100%' });
  svg.style.display = 'block';
  var pending = null, data, disposed = false;
  function schedule() {
    if (!disposed && data && pending === null) pending = requestAnimationFrame(draw);
  }
  var lastWidth;
  var resize = new ResizeObserver(function (entries) {
    var width = entries[0].contentRect.width;
    if (width === lastWidth) return;
    lastWidth = width;
    schedule();
  });
  resize.observe(root);
  var removal = new MutationObserver(function () {
    if (!root.isConnected || !root.contains(svg)) dispose();
  });
  removal.observe(document, { childList: true, subtree: true });
  function dispose() {
    disposed = true;
    resize.disconnect();
    removal.disconnect();
    if (pending !== null) cancelAnimationFrame(pending);
    svg.remove();
  }
  fontsReady((x.label || '') + (y.label || ''), root).then(schedule);

  function ticks(axis, length, count) {
    var unit = Math.pow(10, Math.floor(Math.log10(length / count)));
    var ratio = length / count / unit;
    var step = unit * (ratio <= 1 ? 1 : ratio <= 2 ? 2 : ratio <= 5 ? 5 : 10);
    var first = Math.ceil(axis.domain[0] / step);
    var values = [];
    for (var i = 0; i <= count; i++) {
      var v = (first + i) * step;
      if (v > axis.domain[1]) break;
      if (v >= axis.domain[0]) values.push(v);
    }
    return values;
  }
  function label(value) {
    var n = Number(value.toPrecision(6));
    return Math.abs(n) >= 1e5 || (n && Math.abs(n) < 0.001) ? n.toExponential(2) : String(n);
  }
  function draw() {
    pending = null;
    var width = Math.floor(lastWidth || svg.clientWidth || 480);
    var size = smallSize(root), row = Math.ceil(size * 1.6);
    var curves = (data.curves || []).slice(0, 6);
    svg.replaceChildren();
    svg.setAttribute('aria-label', [y.label, x.label].concat(curves.map(function (c) { return c.label; })).filter(Boolean).join(' · ') || 'y = f(x)');
    function text(value, px, py, anchor) {
      return element(svg, 'text', { x: px, y: py, 'text-anchor': anchor }, value);
    }
    function measure(node) {
      return node.getComputedTextLength ? node.getComputedTextLength() : node.textContent.length * size;
    }
    function series(i) { return 'var(--viz-series-' + (i + 1) + ')'; }
    var top = row;
    if (y.label) {
      text(y.label, 4, size, 'start');
      top += row;
    }
    var height = Math.max(140, Math.min(300, Math.round(width * 0.48)));
    var yt = ticks(y, dy, Math.floor(height / (row * 1.5)));
    var left = 12;
    var labels = yt.map(function (v) {
      var node = text(label(v), 0, 0, 'end');
      left = Math.max(left, Math.ceil(measure(node)) + 9);
      return node;
    });
    var w = Math.max(1, width - left - 12);
    function px(v) { return w * (v - x.domain[0]) / dx; }
    function py(v) { return height * (y.domain[1] - v) / dy; }
    function line(x1, y1, x2, y2, stroke) {
      element(svg, 'line', { x1: x1, y1: y1, x2: x2, y2: y2, stroke: stroke });
    }
    yt.forEach(function (v, i) {
      var pos = top + py(v);
      labels[i].setAttribute('x', left - 6);
      labels[i].setAttribute('y', pos + size / 3);
      line(left, pos, left + w, pos, v === 0 ? 'var(--viz-axis)' : 'var(--viz-grid)');
    });
    line(left, top, left, top + height, 'var(--viz-axis)');
    line(left, top + height, left + w, top + height, 'var(--viz-axis)');
    var bottom = top + height + row;
    var end = -Infinity;
    ticks(x, dx, Math.max(2, Math.min(12, Math.floor(w / 56)))).forEach(function (v) {
      var pos = left + px(v);
      var node = text(label(v), pos, bottom, 'middle');
      var half = measure(node) / 2;
      if (pos - half < end + 8 || pos - half < 0 || pos + half > width) return node.remove();
      end = pos + half;
      line(pos, top, pos, top + height, v === 0 ? 'var(--viz-axis)' : 'var(--viz-grid)');
    });
    if (x.label) {
      bottom += row;
      text(x.label, width - 4, bottom, 'end');
    }
    // A nested viewport clips the data without document-global clipPath IDs.
    var area = element(svg, 'svg', { x: left, y: top, width: w, height: height, overflow: 'hidden' });
    var band = data.highlight, edges = [];
    if (band && Number.isFinite(band[0]) && Number.isFinite(band[1])) {
      var start = Math.max(x.domain[0], band[0]), stop = Math.min(x.domain[1], band[1]);
      if (stop > start) {
        edges = [start, stop];
        element(area, 'rect', { x: px(start), y: 0, width: px(stop) - px(start),
          height: height, fill: series(0), opacity: 0.12 });
      }
    }
    var legendX = 4;
    curves.forEach(function (curve, index) {
      var stroke = series(index);
      if (curve.label) {
        var legend = text(curve.label, 0, 0, 'start');
        var space = measure(legend) + 36;
        if (legendX === 4 || legendX + space > width) {
          bottom += row;
          legendX = 4;
        }
        line(legendX, bottom - size / 3, legendX + 16, bottom - size / 3, stroke);
        legend.setAttribute('x', legendX + 22);
        legend.setAttribute('y', bottom);
        legendX += space;
      }
      function visible(v) { return Number.isFinite(v) && v >= x.domain[0] && v <= x.domain[1]; }
      function ordinate(value) {
        return Math.max(-1e6, Math.min(1e6, py(value)));
      }
      if (curve.samples) {
        var baseline = Math.max(0, Math.min(height, py(0)));
        curve.samples.slice(0, 512).forEach(function (pair) {
          if (!pair || !visible(pair[0]) || !Number.isFinite(pair[1])) return;
          var cx = px(pair[0]), cy = ordinate(pair[1]);
          element(area, 'line', { x1: cx, x2: cx, y1: baseline, y2: cy, stroke: stroke,
            'stroke-width': 'var(--viz-line-width)' });
          element(area, 'circle', { cx: cx, cy: cy, r: 3, fill: stroke });
        });
        return;
      }
      var keys = new Set((curve.keyPoints || []).slice(0, 128).filter(visible));
      var breaks = new Set((curve.breaks || []).slice(0, 128).filter(visible));
      // Match the shaded boundaries even when the model marks only the peak.
      var samples = new Set([...keys, ...breaks, ...edges]);
      var count = Math.max(160, Math.min(1600, 2 * w));
      for (var i = 0; i < count; i++) samples.add(x.domain[0] + dx * (i / count));
      samples.add(x.domain[1]);
      var path = '', command = 'M', markers = [];
      Array.from(samples).sort(function (a, b) { return a - b; }).forEach(function (v) {
        if (breaks.has(v)) {
          command = 'M';
          return;
        }
        var value = curve.value(v);
        if (!Number.isFinite(value)) {
          command = 'M';
          return;
        }
        // Keep extreme finite values inside the SVG coordinate range.
        var pos = ordinate(value);
        path += command + px(v) + ',' + pos;
        command = 'L';
        if (keys.has(v)) markers.push({ cx: px(v), cy: pos, r: 3, fill: stroke });
      });
      element(area, 'path', { d: path, fill: 'none', stroke: stroke,
        'stroke-width': 'var(--viz-line-width)', 'stroke-linejoin': 'round' });
      markers.forEach(function (attrs) { element(area, 'circle', attrs); });
    });
    svg.setAttribute('height', bottom + row / 2);
  }
  return { update: function (next) { data = next; schedule(); }, dispose: dispose };
}
`
