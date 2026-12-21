import { Vector3, Matrix4, Euler, QuadraticBezierCurve3 } from "three";
import { geoEquirectangular, geoPath } from "d3-geo";
import { feature } from "topojson-client";
import atlas from "world-atlas/land-110m.json";

const pi = Math.PI,
  rad = pi / 180;
function point(lon, lat) {
  return new Vector3().setFromSphericalCoords(1, (90 - lat) * rad, lon * rad);
}
// Rasterize Natural Earth land once, then sample at equal distances along each parallel.
function land() {
  const mask = document.createElement("canvas");
  mask.width = 720;
  mask.height = 360;
  const ctx = mask.getContext("2d");
  ctx.beginPath();
  geoPath(
    geoEquirectangular()
      .scale(360 / pi)
      .translate([360, 180]),
    ctx,
  )(feature(atlas, atlas.objects.land));
  ctx.fill();
  const pixels = ctx.getImageData(0, 0, 720, 360).data;
  const dots = [];
  for (let lat = -85; lat < 86; lat += 1.12)
    for (let lon = -180; lon < 180; lon += 1.12 / Math.cos(lat * rad)) {
      if (
        pixels[
          4 * (Math.floor((90 - lat) * 2) * 720 + Math.floor((lon + 180) * 2)) +
            3
        ] > 80
      )
        dots.push(point(lon, lat));
    }
  return dots;
}

export function globe(canvas) {
  const ctx = canvas.getContext("2d"),
    dots = land();
  const cities = [
    [127, 37],
    [140, 36],
    [104, 1],
    [73, 19],
    [151, -34],
    [55, 25],
    [18, 59],
    [121, 14],
    [116, 40],
    [-122, 38],
    [-74, 41],
    [2, 49],
    [-47, -23],
    [28, -26],
  ].map((pair) => point(...pair));
  const routes = [
    [0, 3],
    [0, 4],
    [0, 6],
    [0, 9],
    [1, 7],
    [2, 5],
    [2, 4],
    [3, 6],
    [5, 13],
    [8, 5],
    [9, 10],
    [10, 11],
    [10, 12],
    [11, 13],
    [11, 5],
  ].map(([a, b]) => {
    const mid = cities[a]
      .clone()
      .add(cities[b])
      .normalize()
      .multiplyScalar(1.22 + cities[a].distanceTo(cities[b]) * 0.52);
    return new QuadraticBezierCurve3(cities[a], mid, cities[b]).getPoints(100);
  });
  const grid = [];
  for (let i = -75; i <= 75; i += 15)
    grid.push(Array.from({ length: 121 }, (_, j) => point(j * 3, i)));
  for (let i = 0; i < 360; i += 15)
    grid.push(Array.from({ length: 61 }, (_, j) => point(i, j * 3 - 90)));
  const matrix = new Matrix4(),
    temp = new Vector3();
  const project = (v) => temp.copy(v).applyMatrix4(matrix);
  let yaw = -109 * rad,
    pitch = 0.41,
    drag,
    frame,
    time = 0,
    last = 0,
    visible = true,
    play = false,
    dirty = true;
  function draw() {
    const size = canvas.width,
      r = size * 0.348;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, size, size);
    ctx.translate(size / 2, size / 2);
    ctx.scale(r, -r);
    matrix.makeRotationFromEuler(new Euler(pitch, yaw, -0.17, "ZXY"));
    const disk = (x, y, s, color) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(x, y, s, 0, 2 * pi);
      ctx.fill();
    };
    const ocean = ctx.createRadialGradient(-0.25, 0.25, 0.1, 0, 0, 1);
    ["#031214", "#042427", "#075356", "#43ffe3"].forEach((c, i) =>
      ocean.addColorStop([0, 0.77, 0.983, 1][i], c),
    );
    disk(0, 0, 1, ocean);
    function line(points, color, width) {
      ctx.beginPath();
      let pen = false;
      for (const v of points) {
        const { x, y, z } = project(v);
        if (z < 0 && x * x + y * y < 1) {
          pen = false;
          continue;
        }
        if (pen) ctx.lineTo(x, y);
        else ctx.moveTo(x, y);
        pen = true;
      }
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.stroke();
    }
    grid.forEach((path) => line(path, "#4dffe337", 0.002));
    const groups = [new Path2D(), new Path2D(), new Path2D()];
    for (const v of dots) {
      const { x, y, z } = project(v);
      if (z <= 0) continue;
      const s = 0.003 + z * 0.0028;
      groups[z < 0.35 ? 0 : z < 0.7 ? 1 : 2].rect(x - s, y - s, s * 2, s * 2);
    }
    groups.forEach((p, i) => {
      ctx.fillStyle = ["#34cbb5", "#41efd1", "#92ffe4"][i];
      ctx.fill(p);
    });
    function glow(x, y, s) {
      const grad = ctx.createRadialGradient(x, y, 0, x, y, s);
      grad.addColorStop(0, "#fff8ce");
      grad.addColorStop(0.23, "#ff862b");
      grad.addColorStop(1, "#ff550000");
      disk(x, y, s, grad);
      disk(x, y, s * 0.14, "white");
    }
    routes.forEach((path, i) => {
      line(path, i % 3 ? "#ff9948dd" : "#c2fffacc", 0.0038);
      const { x, y, z } = project(path[Math.floor((time * 24 + i * 37) % 100)]);
      if (z >= 0 || x * x + y * y > 1) glow(x, y, 0.044);
    });
    cities.forEach((v, i) => {
      const { x, y, z } = project(v);
      if (z < 0) return;
      glow(x, y, 0.077);
      ctx.beginPath();
      ctx.arc(x, y, 0.034 + 0.012 * Math.sin(time * 3 + i), 0, pi * 2);
      ctx.strokeStyle = "#ffae64";
      ctx.lineWidth = 0.004;
      ctx.stroke();
    });
  }
  function tick(now) {
    frame = 0;
    if (!visible) return;
    if (play && now - last > (canvas.clientWidth < 550 ? 48 : 32)) {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      time += dt;
      if (!drag) yaw -= dt * 0.085;
      dirty = true;
    }
    if (dirty) {
      draw();
      dirty = false;
    }
    if (play) wake();
  }
  function wake() {
    if (!frame) frame = requestAnimationFrame(tick);
  }
  function change() {
    dirty = true;
    wake();
  }
  const resize = new ResizeObserver(() => {
    canvas.width = canvas.height = Math.min(
      1500,
      Math.round(canvas.clientWidth * Math.min(devicePixelRatio, 2)),
    );
    change();
  });
  resize.observe(canvas);
  const observer = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible) change();
  });
  observer.observe(canvas);
  canvas.onpointerdown = (e) => {
    canvas.setPointerCapture(e.pointerId);
    drag = [e.clientX, e.clientY, yaw, pitch];
  };
  canvas.onlostpointercapture = () => (drag = null);
  canvas.onpointermove = (e) => {
    if (!drag) return;
    yaw = drag[2] + ((e.clientX - drag[0]) * 5) / canvas.clientWidth;
    pitch = Math.max(
      -1.3,
      Math.min(1.3, drag[3] + (e.clientY - drag[1]) * 0.005),
    );
    change();
  };
  return {
    motion(value) {
      play = value;
      change();
    },
    turn(delta) {
      yaw += delta;
      change();
    },
    dispose() {
      cancelAnimationFrame(frame);
      observer.disconnect();
      resize.disconnect();
    },
  };
}
