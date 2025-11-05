function solution(D) {
  const names = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
  const idxFromDate = (s) => {
    const d = new Date(s + "T00:00:00Z");
    const dow = d.getUTCDay();
    return (dow + 6) % 7;
  };

  const sums = Array(7).fill(0);
  const present = Array(7).fill(false);

  for (const [dateStr, val] of Object.entries(D)) {
    const i = idxFromDate(dateStr);
    sums[i] += val | 0;
    present[i] = true;
  }

  const value = sums.slice();
  const dist = (a, b) => (b - a + 7) % 7 || 7;
  const anchors = [];
  for (let i = 0; i < 7; i++) if (present[i]) anchors.push(i);
  if (anchors.length === 0) {
    return Object.fromEntries(names.map((n) => [n, 0]));
  }
  for (let t = 0; t < anchors.length; t++) {
    const a = anchors[t];
    const b = anchors[(t + 1) % anchors.length];
    const span = dist(a, b);
    if (span === 1) continue;
    const step = (value[b] - value[a]) / span;
    for (let k = 1; k < span; k++) {
      const pos = (a + k) % 7;
      if (!present[pos]) {
        value[pos] = value[a] + step * k;
        present[pos] = true;
      }
    }
  }

  const out = {};
  for (let i = 0; i < 7; i++) out[names[i]] = Math.round(value[i]);
  return out;
}

module.exports = {solution};
