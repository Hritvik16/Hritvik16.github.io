// Inverted index with BM25 and query-likelihood ranking.
export function buildIndex(scenes) {
  const index = new Map(), lengths = [];
  let total = 0;
  scenes.forEach(([, , text], doc) => {
    const tokens = text.split(" ");
    lengths.push(tokens.length);
    total += tokens.length;
    for (const token of tokens) {
      if (!token) continue;
      let postings = index.get(token);
      if (!postings) index.set(token, (postings = new Map()));
      postings.set(doc, (postings.get(doc) || 0) + 1);
    }
  });
  return { index, lengths, total, count: scenes.length };
}

const K1 = 1.1, K2 = 10, B = 0.6, MU = 1000;

export function rank({ index, lengths, total, count }, query, model) {
  const terms = query.filter((t) => index.has(t));
  const docs = new Set(terms.flatMap((t) => [...index.get(t).keys()]));
  const stats = terms.map((t) => {
    const postings = index.get(t);
    return {
      postings,
      inQuery: terms.filter((u) => u === t).length,
      inCorpus: [...postings.values()].reduce((a, b) => a + b, 0),
    };
  });
  const score = (doc) => stats.reduce((sum, { postings, inQuery, inCorpus }) => {
    const f = postings.get(doc) || 0, len = lengths[doc];
    if (model === "ql") return sum + Math.log((f + (MU * inCorpus) / total) / (len + MU));
    if (!f) return sum;
    const n = postings.size;
    const K = K1 * (1 - B + (B * len) / (total / count));
    return sum + Math.log((count - n + 0.5) / (n + 0.5))
      * (((K1 + 1) * f) / (K + f)) * (((K2 + 1) * inQuery) / (K2 + inQuery));
  }, 0);
  return [...docs].map((doc) => ({ doc, score: score(doc) })).sort((a, b) => b.score - a.score);
}
