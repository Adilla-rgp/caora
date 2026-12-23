export type Circle = { x: number; y: number; r: number };
export type Row = { base: number; x: number; cap: number };

export type Drawing = {
  width: number;
  height: number;
  /** Limites do conteúdo, para as linhas de guia. */
  left: number;
  right: number;
  rows: Row[];
  circles: Circle[];
  /** Espaço que "Sólido por dentro" ocupa. */
  dentro: DOMRect;
};

const local = (r: DOMRect, s: DOMRect) => new DOMRect(r.x - s.x, r.y - s.y, r.width, r.height);

function textRect(el: Element, s: DOMRect) {
  const range = document.createRange();
  range.selectNodeContents(el);
  return local(range.getBoundingClientRect(), s);
}

/** Mede a frase como ela está na tela: tudo no desenho sai daqui, nada é fixo. */
export function measure(section: HTMLElement, copy: HTMLElement): Drawing | null {
  const s = section.getBoundingClientRect();
  const fora = copy.querySelector('[data-line="fora"]');
  const dentro = copy.querySelector('[data-line="dentro"]');
  const ctx = document.createElement("canvas").getContext("2d");
  if (!fora || !dentro || !ctx) return null;

  const rows: Row[] = [];
  const circles: Circle[] = [];

  for (const line of [fora, dentro]) {
    const css = getComputedStyle(line);
    ctx.font = `${css.fontStyle} ${css.fontWeight} ${css.fontSize} ${css.fontFamily}`;
    const x = ctx.measureText("x").actualBoundingBoxAscent;
    const cap = ctx.measureText("B").actualBoundingBoxAscent;
    const bases: number[] = [];
    line.querySelectorAll("[data-base]").forEach((b) => {
      const y = b.getBoundingClientRect().bottom - s.y;
      if (!bases.some((v) => Math.abs(v - y) < 4)) bases.push(y);
    });
    bases.forEach((base) => rows.push({ base, x, cap }));

    // O compasso trabalha nas letras "o" da primeira frase, que são quase redondas.
    if (line !== fora) continue;
    const o = ctx.measureText("o");
    const oWidth = o.actualBoundingBoxRight + o.actualBoundingBoxLeft;
    const walker = document.createTreeWalker(line, NodeFilter.SHOW_TEXT);
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      [...(node.textContent ?? "")].forEach((letter, i) => {
        if (letter !== "o") return;
        const range = document.createRange();
        range.setStart(node, i);
        range.setEnd(node, i + 1);
        const r = local(range.getBoundingClientRect(), s);
        const base = bases.reduce((a, b) => (Math.abs(b - r.bottom) < Math.abs(a - r.bottom) ? b : a));
        circles.push({
          x: r.x - o.actualBoundingBoxLeft + oWidth / 2,
          y: base - (o.actualBoundingBoxAscent - o.actualBoundingBoxDescent) / 2,
          r: (Math.max(oWidth, o.actualBoundingBoxAscent + o.actualBoundingBoxDescent) / 2) * 1.06,
        });
      });
    }
  }

  const box = copy.getBoundingClientRect();
  return {
    width: s.width,
    height: s.height,
    left: box.x - s.x,
    right: box.right - s.x,
    rows,
    circles,
    dentro: textRect(dentro, s),
  };
}
