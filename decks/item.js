// Short forms for writing review items. The key is always choice 0 (the site shuffles).
//   mc(id, topic, difficulty, { stem, classes, methods, code, q, c: [4 choices], w: [4 reasons], v })
//   out(id, topic, difficulty, { stem, classes, methods, code, a: "exact output", w: "reason" })
// v: the expected output, or a full verify object (tools/verify-java.mjs). Items in words only have no v.
const clean = (o) => Object.fromEntries(Object.entries(o).filter(([, x]) => x !== undefined));
export const PRINTED = "What is printed as a result of executing the code segment?";
const SEG = "Consider the following code segment.";
const CLS = "Consider the following class and code segment. The code segment appears in another class.";
const MET = "Consider the following method and code segment. The method is `static` and in the same class as the code segment.";
const stemOf = (o) => o.stem ?? (o.classes && o.code ? CLS : o.methods && o.code ? MET : o.code ? SEG : undefined);
export const maker = (skillOf) => ({
  mc: (id, topic, difficulty, o) => clean({ id, skill: o.skill || skillOf(topic), type: "mcq", topic, difficulty, stem: stemOf(o), classes: o.classes, methods: o.methods, code: o.code,
    question: o.q || PRINTED, choices: o.c, mono: o.mono, why: o.w, answer: 0, verify: typeof o.v === "string" ? { out: o.v } : o.v }),
  out: (id, topic, difficulty, o) => clean({ id, skill: o.skill || skillOf(topic), type: "output", topic, difficulty, stem: stemOf(o), classes: o.classes, methods: o.methods, code: o.code,
    question: "What is printed? Type it exactly, one line per line.", answer: o.a, why: o.w, verify: { ...(o.v || {}), out: o.a } }),
});
