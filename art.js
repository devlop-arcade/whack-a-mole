import {
  gear,
  svg,
  pipe,
  sprite as pixels,
  rect,
  spark,
  group,
} from "./kit/pixels.js";
// Small hand-drawn pixel tiles, composed at the native resolution of each scene.
const colors = {
  k: "#231d34",
  c: "#653939",
  b: "#995238",
  h: "#c77a48",
  l: "#efac6a",
  p: "#ff8483",
  r: "#c54154",
  w: "#fffcef",
  a: "#ffda9a",
  y: "#ffce39",
  o: "#ed8924",
  v: "#abc2e8",
  d: "#4a2d3a",
};
const sprite = (rows, x, y, s) => pixels(rows, x, y, s, colors);
const face =
  "..........kkkkkkkkk .......kkkhhhhhhhhhkkk .....kkhhllllhhhhhhbbbkk ....khhlllbbbbbbbbbbbbbbk ...khhlbbbbbbbbbbbbbbbbbbk ..khhbbbbbbbbbbbbbbbbbbbbck ..khbbbbbbbbbbbbbbbbbbbbcck .khbbbbkkkkbbbbbbbkkkkbbbcck .khbbbkwwkkkbbbbbkwwkkkbbcck .kbbbbkwwkkkaaaaakwwkkkbbcck kbbbbbkkkkkaakkkaakkkkkbbbcck kbbpppbbbaakkpppkk aabbbpppbcck kbppppbbaakpwwwpppkaabbppppck kbbbbbaaaakpppppprkaaaabbbcck kbbbbaaaaaakrrrrrkaaaaaabccck kcbbaaaaaaaakkkkkaaaaaaaaccck kccbaaaaakaaaakaaaakaaaaaccck .kccbaaaaakkkkakkkkaaaaaccck .kcccbaaaaakwwwwwkaaaaabccck ..kcccbbbaaakkkkkaaaabcccck ...kkccccbbbbbbbbbbccccc kk"
    .replace("kk a", "kka")
    .replace("ccc kk", "ccckk");
const paw =
  "..kkkkkk.. .kllhhhbk. klhlhlhhbk klhlhlhhbk khbhbhhbbk .kbbbbbbk. ..kkkkkk..";
const lens = `
..kkkkkk..
.kyyyyggk.
kyggggoook
kykttttkok
kgkvvuukrk
kgkvutukrk
kokuttkkbk
kroooorrbk
.kbbrrbbk.
..kkkkkk..`;
const goggles =
  pixels(
    "kbbrrrrrrrrrrrrrrrrrrrrrrbbk kggggggggggggggggggggggggggk krrroooooooooooooooooooorrrk kbbbbbbbbbbbbbbbbbbbbbbbbbbk",
    0.5,
    1.5,
  ) +
  pixels(lens, 3.3, -2.5, 1.04) +
  pixels(lens, 15.5, -2.5, 1.04);
const mole = (x, y, s) =>
  '<g transform="translate(' +
  x +
  " " +
  y +
  ") scale(" +
  s +
  ')"><path fill="#372039" d="M-2 20h34v1h4v3h-5v1H-2v-1h-5v-3h5z"/>' +
  sprite(face, 0, 0) +
  goggles +
  sprite(paw, -2, 17) +
  sprite(paw, 21, 17) +
  "</g>";
const hammer = `...kkkkkkkkkkkkkkkkkkkkkkkk...
..kyyyykggggggggggggggkyyyyk..
.kgggggkyyyyyyyyyyyyyykoooook.
koyyyyykoooggggggggoookyygggok
kggoooogrrokkkkkkkkorrgoooorgk
kgoooorgbrokttuutukorbgoooorgk
kgoooorgbrokuvvuuukorbgoooorgk
korrrrrobrokttttttkorborrbrrok
kobbbbrobrokkkkkkkkorbobbbbkok
.korrrrokrrrrrrrrrrrrkorrrrok.
..kbbbkkbbbbbbbbbbbbbbkkbbbk..
...kkk.....kgggggok.....kkk...
...........korrbbbk...........
............kyorok............
............kgrok.............
............kgrok.............
............kbrok.............
............kyork.............
............kgork.............
............kbrbk.............
............kgork.............
............kgork.............
............kbrbk.............
............kgork.............
............kgork.............
............kbrbk.............
...........koooook............
............kkkkk.............`;
const steam = (x, y, c) =>
  `<path fill="${c}" d="M${x} ${y}h4v-4h3v-4h5v-4h6v-3h6v-2h-12v2h-6v4h-4v5h-2z"/>`;
function city() {
  let out = "";
  for (let i = 0; i < 22; i++) {
    const y = i * 6,
      t = i / 22;
    out += rect(
      0,
      y,
      360,
      6,
      `rgb(${21 + t * 51},${27 + t * 130},${48 + t * 116})`,
    );
  }
  for (let i = 0; i < 94; i++)
    out += rect(
      (i * 71) % 360,
      (i * i * 13) % 67,
      1,
      1,
      i % 3 ? "#467085" : "#fce0a7",
    );
  for (const [x, y, s] of [
    [156, 35, 1],
    [199, 17, 1],
    [249, 8, 0.7],
    [337, 13, 1],
    [173, 54, 1.5],
    [38, 9, 0.6],
    [122, 17, 0.6],
    [226, 32, 1],
    [305, 58, 1.2],
  ])
    out += spark(x, y, s);
  for (const [x, y, s] of [
    [218, 52, 1],
    [300, 24, 0.6],
    [155, 68, 0.8],
    [319, 49, 0.7],
    [74, 56, 1],
    [5, 50, 1],
  ])
    out += group(x, y, s, steam(0, 0, "#4d7481") + steam(2, 3, "#315264"));
  for (let layer = 0; layer < 2; layer++)
    for (let i = 0; i < 23; i++) {
      const x = i * 17 - 5 + layer * 4,
        y = 61 + ((i * 13) % 23) + layer * 17,
        c = layer ? "#182337" : "#294054";
      out +=
        rect(x, y, 18, 120 - y, c) +
        rect(x + 2, y - 4, 12, 4, c) +
        rect(x + 4, y - 11, 3, 8, c);
      for (let j = 0; j < 9; j++)
        out += rect(
          x + 2 + 5 * (j % 3),
          y + 3 + 6 * Math.floor(j / 3),
          2,
          3,
          (j + i) % 3 ? (layer ? "#df8147" : "#477381") : "#ffca70",
        );
    }
  for (const [x, y, w] of [
    [214, 51, 10],
    [310, 46, 8],
    [329, 29, 12],
    [348, 49, 8],
    [0, 56, 13],
    [160, 69, 8],
  ]) {
    out +=
      rect(x, y, w, 120 - y, "#161727") + rect(x + 2, y, 2, 120 - y, "#794039");
    for (let i = y; i < 108; i += 14)
      out +=
        rect(x - 1, i, w + 2, 3, "#362335") +
        rect(x - 1, i, w + 2, 1, "#c4763e");
  }
  out +=
    gear(191, 99, 27, "#a8613a", "#532c27") +
    gear(348, 95, 33) +
    gear(305, 91, 18, "#e59947", "#aa512c");
  out +=
    pipe(0, 117, 360) +
    pipe(0, 124, 360) +
    pipe(0, 109, 125) +
    pipe(315, 111, 45);
  for (const [x, y] of [
    [123, 116],
    [160, 120],
    [178, 115],
    [321, 114],
    [339, 122],
  ])
    out += gear(x, y, 10);
  return out;
}
const mallet =
  '<g transform="translate(287,5) rotate(32)">' +
  pixels(hammer, 0, 0, 1.95) +
  "</g>";
const scene =
  city() +
  mallet +
  spark(318, 23, 1.3) +
  spark(218, 38, 1.6) +
  spark(308, 83, 1.5);
export const hero = svg(360, 132, scene + mole(223, 48, 2.85));
export const cover = svg(
  120,
  65,
  group(-68, -7, 0.55, scene) + mole(36, 18, 1.72),
);
export const target = svg(44, 29, mole(7, 3, 1));
export const icon = svg(
  40,
  40,
  rect(0, 0, 40, 40, "#173643") + gear(19, 19, 18) + mole(5.5, 10, 1),
);
