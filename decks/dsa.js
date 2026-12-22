// Post AP I: Data Structures and Algorithms. Review only for now: no practice tests.
// To hold a topic back until it is taught, give it a date in OPENS ("YYYY-MM-DD"): its questions stay out of review until then.
import review from "./dsa/review.js";

const OPENS = { /* graphs: "2027-04-01" */ };

export default {
  id: "dsa",
  course: "Post AP I",
  title: "Data Structures and Algorithms",
  dates: [],
  lang: "java",
  typeNames: { mcq: "Multiple choice", output: "Type the output", code: "Free response" },
  focus: [
    { id: "lists", name: "Stacks, queues, and linked lists", skills: ["stackq", "linked", "generic"] },
    { id: "trees", name: "Trees and heaps", skills: ["trees", "heaps"] },
    { id: "hashgraph", name: "Hash tables and graphs", skills: ["hash", "graphs"] },
    { id: "fr", name: "Free response", types: ["code"], size: 3 },
  ],
  skills: [
    { id: "eff", name: "Sorting and efficiency", from: "Big O, sorting", short: "Big O" },
    { id: "stackq", name: "Stacks and queues", from: "LIFO and FIFO", short: "Stacks" },
    { id: "generic", name: "Generics and exceptions", from: "Type parameters, throw, catch", short: "Generics" },
    { id: "linked", name: "Linked lists", from: "Nodes and references", short: "Linked" },
    { id: "compare", name: "Interfaces and Comparable", from: "implements, compareTo", short: "Compare" },
    { id: "trees", name: "Binary search trees and AVL trees", from: "Insert, traverse, balance", short: "Trees" },
    { id: "heaps", name: "Heaps and priority queues", from: "Min heap, max heap", short: "Heaps" },
    { id: "hash", name: "Hash tables", from: "Buckets, collisions, hashCode", short: "Hash" },
    { id: "graphs", name: "Graphs", from: "BFS, DFS, Dijkstra", short: "Graphs" },
  ],
  items: review.map((it) => (OPENS[it.skill] ? { ...it, opens: OPENS[it.skill] } : it)),
};
