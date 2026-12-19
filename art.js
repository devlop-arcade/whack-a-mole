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
function sprite(rows, x, y, s = 1) {
  let shapes = "";
  rows.split(" ").forEach((line, i) => {
    for (let j = 0; j < line.length;) {
      let end = j + 1;
      while (line[end] === line[j]) end++;
      if (colors[line[j]])
        shapes +=
          '<path fill="' +
          colors[line[j]] +
          '" d="M' +
          j +
          " " +
          i +
          "h" +
          (end - j) +
          "v1H" +
          j +
          'z"/>';
      j = end;
    }
  });
  return (
    '<g transform="translate(' +
    x +
    " " +
    y +
    ") scale(" +
    s +
    ')">' +
    shapes +
    "</g>"
  );
}
const face =
  "..........kkkkkkkkk .......kkkhhhhhhhhhkkk .....kkhhllllhhhhhhbbbkk ....khhlllbbbbbbbbbbbbbbk ...khhlbbbbbbbbbbbbbbbbbbk ..khhbbbbbbbbbbbbbbbbbbbbck ..khbbbbbbbbbbbbbbbbbbbbcck .khbbbbkkkkbbbbbbbkkkkbbbcck .khbbbkwwkkkbbbbbkwwkkkbbcck .kbbbbkwwkkkaaaaakwwkkkbbcck kbbbbbkkkkkaakkkaakkkkkbbbcck kbbpppbbbaakkpppkk aabbbpppbcck kbppppbbaakpwwwpppkaabbppppck kbbbbbaaaakpppppprkaaaabbbcck kbbbbaaaaaakrrrrrkaaaaaabccck kcbbaaaaaaaakkkkkaaaaaaaaccck kccbaaaaakaaaakaaaakaaaaaccck .kccbaaaaakkkkakkkkaaaaaccck .kcccbaaaaakwwwwwkaaaaabccck ..kcccbbbaaakkkkkaaaabcccck ...kkccccbbbbbbbbbbccccc kk"
    .replace("kk a", "kka")
    .replace("ccc kk", "ccckk");
const paw =
  "..kkkkkk.. .kllhhhbk. klhlhlhhbk klhlhlhhbk khbhbhhbbk .kbbbbbbk. ..kkkkkk..";
const mole = (x, y, s) =>
  '<g transform="translate(' +
  x +
  " " +
  y +
  ") scale(" +
  s +
  ')"><path fill="#372039" d="M-2 20h34v1h4v3h-5v1H-2v-1h-5v-3h5z"/>' +
  sprite(face, 0, 0) +
  sprite(paw, -2, 17) +
  sprite(paw, 21, 17) +
  "</g>";
const hammer =
  "...kkkkkkkkkk ........kkkkk ..kwwkrrrrrrrkkkkkkkkkwwwk .kwwkppppppppprrrrrrkwvvk .kwvkprrrrrrrrrrrrrrkwvvk .kwvkrrrrrrrrrrrrrrrkvvvk .kvvkrrrrrrrrrrrrrrrkvvvk .kvvkrrrrrrrrrrrrrrrkvvvk .kvvkdddddddddddddddkvvvk ..kkkkkkkkkkkkkkkkkkkkkk .........kllbk .........kllbk .........kllbk .........kllbk .........kllbk .........khhbk .........khhbk .........khhbk .........khhbk .........khhbk ........kbyyybk .........kkkkk".replace(
    "kkk ........",
    "kkk........",
  );
const star = "..k.. .kyk. kywyk .kyk. ..k..";
const flower = ".ww. wyyw .ww. ..b.";
function svg(w, h, body) {
  return (
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' +
    w +
    " " +
    h +
    '" shape-rendering="crispEdges">' +
    body +
    "</svg>"
  );
}
function field() {
  let scene =
    '<path fill="#70d4ff" d="M0 0h300v110H0z"/><path fill="#96e3ff" d="M0 49h300v60H0z"/><path fill="#b6efff" d="M0 64h300v42H0z"/>';
  for (const [x, y, s] of [
    [-13, 20, 2],
    [64, 6, 1],
    [124, 37, 1],
    [174, 14, 1],
    [250, 29, 2],
    [272, 6, 1],
    [17, 48, 1],
    [216, 1, 1],
  ]) {
    scene +=
      '<g transform="translate(' +
      x +
      " " +
      y +
      ") scale(" +
      s +
      ')"><path fill="#fffdf2" d="M0 12V9h4V6h5V3h3V0h9v3h3v4h6v2h4v3z"/><path fill="#d9f6ff" d="M0 12h34v2H0z"/></g>';
  }
  for (const [y, c, amp] of [
    [76, "#58bed2", 14],
    [82, "#369ead", 9],
    [86, "#278667", 7],
    [89, "#53bb50", 5],
    [94, "#b5ec47", 2],
    [98, "#85d73b", 2],
  ]) {
    for (let x = 0; x < 300; x += 4) {
      const top = Math.round(y + amp * Math.sin(x / (amp + 1) + y));
      scene += '<path fill="' + c + '" d="M' + x + " " + top + 'h4v40h-4z"/>';
    }
  }
  for (let i = 0; i < 50; i++)
    scene +=
      '<path fill="#55b733" d="M' +
      ((i * 43) % 300) +
      " " +
      (98 + ((i * 7) % 12)) +
      'h3v1h-3z"/>';
  for (const x of [6, 28, 97, 142, 168, 267, 288])
    scene += sprite(flower, x, 97 + (x % 6), 1.5);
  return scene;
}
export const hero = svg(
  300,
  110,
  field() +
    sprite(star, 154, 22, 2) +
    sprite(star, 194, 9) +
    sprite(star, 274, 51, 2) +
    sprite(star, 176, 56) +
    '<g transform="translate(237 24) rotate(30)">' +
    sprite(hammer, 0, 0, 2) +
    "</g>" +
    mole(189, 41, 2.45) +
    '<path fill="#fff9dc" d="M181 45l-9-8 3-3zM180 49l-11-2 1-4zM257 17l3-9 4 2zM262 20l9-7 2 4z"/>',
);
export const cover = svg(
  100,
  54,
  '<path fill="#ffac45" d="M0 0h100v54H0z"/>' +
    Array.from(
      { length: 12 },
      (_, i) =>
        '<path transform="rotate(' +
        i * 30 +
        ' 50 34)" fill="#ffd55d" d="M50 34L38 -40h22z"/>',
    ).join("") +
    sprite(star, 10, 12, 2) +
    sprite(star, 82, 29, 2) +
    sprite(star, 74, 6) +
    mole(24, 9, 1.8),
);
export const target = svg(44, 26, mole(7, 0, 1));
