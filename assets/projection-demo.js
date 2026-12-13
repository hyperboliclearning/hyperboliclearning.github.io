(() => {
  const figure = document.getElementById('projection-interactive');
  if (!figure) return;

  const slider = figure.querySelector('input');
  const plot = figure.querySelector('.projection-plot');
  const svg = plot.querySelector('svg');
  const point = svg.querySelector('.projection-handle');
  const image = svg.querySelector('.projection-u');
  const extension = svg.querySelector('.projection-extension');
  const ray = svg.querySelector('.projection-ray');
  const labelX = plot.querySelector('.moving-x');
  const labelU = plot.querySelector('.moving-u');
  const xsValue = figure.querySelector('[data-xs]');
  const x0Value = figure.querySelector('[data-x0]');
  const uValue = figure.querySelector('[data-u]');

  // A reflected SVG group keeps the geometry in the coordinates (Xs, X0).
  const height = x => Math.hypot(1, x);
  const samples = Array.from({ length: 171 }, (_, i) => {
    const x = Number(slider.min) + i / 170 * (slider.max - slider.min);
    return [x, height(x)].join(',');
  });
  svg.querySelector('[data-hyperbola]').setAttribute('d', 'M' + samples.join('L'));

  function label(node, x, y) {
    node.style.setProperty('--x', x);
    node.style.setProperty('--y', y);
  }

  function update() {
    const xs = slider.valueAsNumber;
    const x0 = height(xs);
    const u = xs / (1 + x0);
    point.setAttribute('transform', 'translate(' + xs + ' ' + x0 + ')');
    ray.setAttribute('x1', xs);
    ray.setAttribute('y1', x0);
    ray.setAttribute('x2', u);
    extension.setAttribute('x2', u);
    image.setAttribute('cx', u);
    label(labelX, xs, x0 + .31);
    label(labelU, u + (u < 0 ? -.32 : .32), .23);
    xsValue.textContent = xs.toFixed(2);
    x0Value.textContent = x0.toFixed(3);
    uValue.textContent = u.toFixed(3);
    slider.setAttribute('aria-valuetext', 'Spatial coordinate ' + xsValue.textContent +
      ', time coordinate ' + x0Value.textContent + ', Poincaré coordinate ' + uValue.textContent);
  }

  function move(event) {
    const bounds = svg.getBoundingClientRect();
    const view = svg.viewBox.baseVal;
    // The native range input clamps and rounds to its own min, max and step.
    slider.value = view.x + (event.clientX - bounds.left) / bounds.width * view.width;
    update();
  }

  plot.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0) return;
    plot.setPointerCapture(event.pointerId);
    move(event);
  });
  plot.addEventListener('pointermove', event => {
    if (plot.hasPointerCapture(event.pointerId)) move(event);
  });
  slider.addEventListener('input', update);
  figure.querySelector('button').addEventListener('click', () => {
    slider.value = slider.defaultValue;
    update();
  });

  update();
  figure.querySelector('.projection-original').hidden = true;
  figure.querySelector('.projection-panels').hidden = false;
})();
