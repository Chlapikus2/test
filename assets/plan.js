(function () {
  "use strict";

  window.drawFlangePlan = function drawFlangePlan(canvas) {
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (width === 0 || height === 0) return;

    const dpr = window.devicePixelRatio || 1;
    const scale = Math.min(width / 154, height / 123);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);

    const ctx = canvas.getContext("2d");
    const ink = "#dce8f4";
    const dimensionInk = "#9abfff";
    const labelSize = Math.max(12, Math.min(15, width * 0.024)) / scale;
    const holeCenters = [[-40, -25], [40, -25], [40, 25], [-40, 25]];

    ctx.setTransform(scale * dpr, 0, 0, scale * dpr, canvas.width / 2, canvas.height / 2);
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    ctx.font = `500 ${labelSize}px ui-monospace, "Cascadia Mono", monospace`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    function segment(x1, y1, x2, y2) {
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
    }

    function circle(x, y, radius) {
      ctx.moveTo(x + radius, y);
      ctx.arc(x, y, radius, 0, 2 * Math.PI);
      ctx.closePath();
    }

    function arrow(x, y, inwardX, inwardY) {
      const length = 6 / scale;
      const spread = 2.7 / scale;
      const backX = x + inwardX * length;
      const backY = y + inwardY * length;
      ctx.moveTo(backX - inwardY * spread, backY + inwardX * spread);
      ctx.lineTo(x, y);
      ctx.lineTo(backX + inwardY * spread, backY - inwardX * spread);
    }

    function horizontalDimension(start, end, objectY, y, label, outside) {
      ctx.beginPath();
      segment(start, y, end, y);
      segment(start, objectY, start, y + outside * 2.3);
      segment(end, objectY, end, y + outside * 2.3);
      arrow(start, y, 1, 0);
      arrow(end, y, -1, 0);
      ctx.stroke();
      ctx.fillText(label, (start + end) / 2, y + outside * 11 / scale);
    }

    function verticalDimension(start, end, objectX, x, label, outside) {
      ctx.beginPath();
      segment(x, start, x, end);
      segment(objectX, start, x + outside * 2.3, start);
      segment(objectX, end, x + outside * 2.3, end);
      arrow(x, start, 0, 1);
      arrow(x, end, 0, -1);
      ctx.stroke();
      ctx.save();
      ctx.translate(x + outside * 11 / scale, (start + end) / 2);
      ctx.rotate(-Math.PI / 2);
      ctx.fillText(label, 0, 0);
      ctx.restore();
    }

    // The local drawing units are millimetres. Positive Y points down on the canvas.
    ctx.beginPath();
    ctx.moveTo(-42, -35);
    ctx.arcTo(50, -35, 50, 35, 8);
    ctx.arcTo(50, 35, -50, 35, 8);
    ctx.arcTo(-50, 35, -50, -35, 8);
    ctx.arcTo(-50, -35, 50, -35, 8);
    ctx.closePath();
    circle(0, 0, 16);
    for (const [x, y] of holeCenters) circle(x, y, 3.25);

    ctx.fillStyle = "rgba(107, 151, 207, .12)";
    ctx.fill("evenodd");
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.65 / scale;
    ctx.stroke();

    ctx.beginPath();
    ctx.strokeStyle = "rgba(154, 191, 255, .46)";
    ctx.lineWidth = 1 / scale;
    ctx.setLineDash([9 / scale, 4 / scale, 2 / scale, 4 / scale]);
    segment(-53, 0, -18, 0);
    segment(18, 0, 53, 0);
    segment(0, -38, 0, -18);
    segment(0, 18, 0, 38);
    ctx.stroke();

    ctx.setLineDash([]);
    ctx.beginPath();
    for (const [x, y] of holeCenters) {
      segment(x - 4.5, y, x + 4.5, y);
      segment(x, y - 4.5, x, y + 4.5);
    }
    ctx.stroke();

    ctx.strokeStyle = dimensionInk;
    ctx.fillStyle = dimensionInk;
    horizontalDimension(-40, 40, -30, -47, "80", -1);
    horizontalDimension(-50, 50, 28.5, 47, "100", 1);
    verticalDimension(-25, 25, -45.5, -63, "50", -1);
    verticalDimension(-35, 35, 43.5, 63, "70", 1);
    ctx.fillText("Ø32", 0, 0);

    if (width >= 420 && height >= 270) {
      ctx.beginPath();
      segment(37.7, -22.7, 32, -15.5);
      segment(32, -15.5, 20, -15.5);
      arrow(37.7, -22.7, -0.62, 0.78);
      segment(-47.66, 32.66, -33.5, 28.5);
      segment(-33.5, 28.5, -27, 28.5);
      arrow(-47.66, 32.66, 0.96, -0.28);
      ctx.stroke();

      ctx.textAlign = "right";
      ctx.fillText("4 × Ø6,5", 30.5, -15.5 - 9 / scale);
      ctx.textAlign = "left";
      ctx.fillText("R8", -25.5, 28.5);
    }
  };
}());
