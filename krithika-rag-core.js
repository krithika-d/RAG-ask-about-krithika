/**
 * krithika-rag-core.js
 * Lightweight, dependency-free retrieval engine (TF-IDF + tag boosting).
 * No API key, no external model, no network calls — runs entirely client-side.
 * Works in the browser (attaches to window) and in Node (module.exports) for testing.
 */
(function (root, factory) {
  var mod = factory();
  if (typeof module !== "undefined" && module.exports) {
    module.exports = mod;
  }
  if (typeof root !== "undefined") {
    root.KrithikaRAGCore = mod;
  }
})(typeof window !== "undefined" ? window : globalThis, function () {
  var STOPWORDS = new Set([
    "a","an","the","is","are","was","were","be","been","being","to","of","and","or",
    "in","on","at","for","with","about","as","by","from","up","down","into","over",
    "under","again","further","then","once","here","there","when","where","why","how",
    "all","any","both","each","few","more","most","other","some","such","no","nor",
    "not","only","own","same","so","than","too","very","can","will","just","should",
    "now","do","does","did","doing","have","has","had","having","i","you","he","she",
    "it","we","they","me","him","her","us","them","my","your","his","its","our","their",
    "what","which","who","whom","this","that","these","those","am","if","because","while",
    "does","she's","he's","krithika","krithika's"
  ]);

  // Very small, deliberately conservative stemmer so "projects"/"project",
  // "publications"/"publication", "skills"/"skill" etc. match each other
  // without pulling in a dependency.
  function stem(word) {
    if (word.length <= 3) return word;
    if (/[^aeiou]ies$/.test(word)) return word.slice(0, -3) + "y";
    if (/(ss|us)$/.test(word)) return word; // "process", "campus" stay as-is
    if (/[^aeiou]es$/.test(word)) return word.slice(0, -2);
    if (/[a-z]s$/.test(word)) return word.slice(0, -1);
    return word;
  }

  function tokenize(text) {
    return (text || "")
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, " ")
      .split(/\s+/)
      .filter(function (t) { return t && !STOPWORDS.has(t); })
      .map(stem);
  }

  function buildIndex(chunks) {
    var df = {}; // document frequency per term
    var docs = chunks.map(function (chunk) {
      var bodyTokens = tokenize(chunk.title + " " + chunk.text);
      var tagTokens = (chunk.tags || []).reduce(function (acc, tag) {
        return acc.concat(tokenize(tag));
      }, []);
      var termFreq = {};
      bodyTokens.forEach(function (t) { termFreq[t] = (termFreq[t] || 0) + 1; });
      var uniqueTerms = new Set(bodyTokens.concat(tagTokens));
      uniqueTerms.forEach(function (t) { df[t] = (df[t] || 0) + 1; });
      return {
        chunk: chunk,
        termFreq: termFreq,
        tagSet: new Set(tagTokens),
        length: bodyTokens.length || 1
      };
    });
    return { docs: docs, df: df, N: chunks.length };
  }

  function score(query, index) {
    var qTerms = tokenize(query);
    if (qTerms.length === 0) return [];
    var results = index.docs.map(function (doc) {
      var s = 0;
      qTerms.forEach(function (term) {
        var tf = doc.termFreq[term] || 0;
        var docFreq = index.df[term] || 0;
        var idf = Math.log(1 + index.N / (1 + docFreq));
        // BM25-ish term score, normalized by doc length
        s += (tf / (tf + 1.5 + 1.5 * (doc.length / 40))) * idf;
        // Tag boost: exact keyword match in curated tags counts extra
        if (doc.tagSet.has(term)) s += idf * 0.9;
      });
      return { chunk: doc.chunk, score: s };
    });
    return results
      .filter(function (r) { return r.score > 0; })
      .sort(function (a, b) { return b.score - a.score; });
  }

  function answer(query, chunks, opts) {
    opts = opts || {};
    var topK = opts.topK || 3;
    var minScore = opts.minScore != null ? opts.minScore : 0.35;
    // Beyond the top hit, only pull in further chunks that are genuinely
    // close in relevance — otherwise loosely-related chunks that share a
    // few common words (e.g. every "fit for X role" chunk sharing the word
    // "role") pad out the answer and dilute it.
    var relativeCutoff = opts.relativeCutoff != null ? opts.relativeCutoff : 0.8;
    var index = buildIndex(chunks);
    var ranked = score(query, index).filter(function (r) { return r.score >= minScore; });
    var top = [];
    if (ranked.length > 0) {
      var topScore = ranked[0].score;
      top = ranked
        .filter(function (r) { return r.score >= topScore * relativeCutoff; })
        .slice(0, topK);
    }
    return {
      query: query,
      matches: top,
      hasAnswer: top.length > 0
    };
  }

  return {
    tokenize: tokenize,
    buildIndex: buildIndex,
    score: score,
    answer: answer
  };
});
