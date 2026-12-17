// 용사 도트 스프라이트 (12×14)
const HP = { k: '#1a1423', H: '#dfe6f2', h: '#8f9bb3', s: '#f6c79f', S: '#d9a27c', e: '#1a1423', C: '#d8324e', c: '#8e1f35', A: '#4f78e0', a: '#2f4a9e', B: '#ffd75e', b: '#6b4428', R: '#ff6b8b' };
const HB = ['.....kRk....', '...kkHHkk...', '..kHHHHHhk..', '..kHssssHk..', '..ksesseSk..', '...kssssk...', '..kkCAAAkk..', '.kCCAAaaBBk.', '.kCCAaaaBBk.', '.kCcAAAAkk..', '.kCckaaak...'];
const HL = [['...kAk.kAk..', '...kbk.kbk..', '...kk...kk..'], ['...kAkkAk...', '..kbk..kbk..', '..kk....kk..']];

export const spr = (c, x, y, rows, pal) => rows.forEach((r, j) => {
  for (let i = 0; i < r.length; i++) { const k = pal[r[i]]; if (k) { c.fillStyle = k; c.fillRect(x + i, y + j, 1, 1); } }
});
export const drawPc = (cv, f = 0) => {
  const g = cv.getContext('2d'); g.clearRect(0, 0, 12, 14); spr(g, 0, 0, HB.concat(HL[f]), HP);
};
document.querySelectorAll('canvas[data-pc]').forEach((c) => drawPc(c, 0));
