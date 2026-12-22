export function receipt(title, r) {
  return [
    title,
    r.meta,
    "",
    "INGREDIENTS",
    ...r.ingredients.map((i) => "[ ] " + i),
    "",
    "METHOD",
    ...r.steps.map((s, i) => i + 1 + ". " + s),
  ];
}
export function download(key, lines) {
  let c = document.createElement("canvas"),
    ctx = c.getContext("2d");
  c.width = 384;
  ctx.font = "22px monospace";
  let rows = [];
  for (let line of lines) {
    let current = "";
    for (let word of line.split(" ")) {
      if (current && ctx.measureText(current + " " + word).width > 352) {
        rows.push(current);
        current = word;
      } else current += (current ? " " : "") + word;
    }
    rows.push(current);
  }
  c.height = rows.length * 30 + 32;
  ctx.fillStyle = "white";
  ctx.fillRect(0, 0, c.width, c.height);
  ctx.fillStyle = "black";
  ctx.font = "22px monospace";
  rows.forEach((s, i) => ctx.fillText(s, 16, 30 + i * 30));
  let link = document.createElement("a");
  link.download = key + "-receipt.png";
  link.href = c.toDataURL();
  link.click();
}
