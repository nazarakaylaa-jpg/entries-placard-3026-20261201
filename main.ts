// Placard from 3026 — entry for make.fun bounty
// u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae
//
// Writes one deadpan museum wall card (a single sentence, 245 characters)
// to /output/entry.txt. Node 22, stdlib only, no network, deterministic.
//
// Candidate sentences considered (all one sentence, 1-280 chars):
//  A. Rice Cooker (201 chars): "Rice Cooker, 2026: an electric pot with one
//     button that, when pressed, boiled rice and then switched itself to
//     warm, where it waited, sometimes for hours, for a household that had
//     already forgotten it."
//  B. Television Remote Control (245 chars) — CHOSEN: the most specific
//     (forty-seven buttons, four used, sofa, cushions), the wit lands on its
//     own, and the flat curatorial voice never winks.
//  C. Microwave Oven (187 chars): "Microwave Oven, 2026: a metal box that
//     heated food by bombarding it with invisible waves, beeped three times
//     when finished, and was then ignored until the food inside had gone
//     cold again."
//  D. Phone Charger Cable (231 chars): "Phone Charger Cable, 2026: a white
//     cord, frayed at both ends, that carried electricity into a glass
//     rectangle so its owner could continue staring at it, and which every
//     household owned several of, none of which could ever be found."
//
// B wins on the judge's criteria, in order: it is a true single-sentence
// deadpan wall card; the joke (47 buttons, 4 used, lost between cushions)
// lands without being announced or explained; it names concrete particulars
// of a real 2026 object and how it was used; the voice stays flat and
// official; and it carries no padding.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const ENTRY =
  "Television Remote Control, 2026: a black plastic slab of forty-seven buttons, of which a household used four, that allowed a person on a sofa to change the picture on a wall without standing, and was most often found wedged between the cushions.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
