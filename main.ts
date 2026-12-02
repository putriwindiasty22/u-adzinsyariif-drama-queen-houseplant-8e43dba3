// A houseplant keeps a grudge ledger, then files the paperwork.
//
// The plant has been tallying every watering round. The cactus got two.
// This plant got none. The verdict below is the plant's formal complaint,
// assembled piece by piece so each part of the grievance is on record.

const fs = require("node:fs");
const path = require("node:path");

const ledger = {
  cactusWaterings: 2,
  plantWaterings: 0,
  windowsill: "windowsill",
};

function tallySentence(record) {
  const cactusWord = record.cactusWaterings === 1 ? "once" : "twice";
  const plantWord = record.plantWaterings === 0 ? "never" : `${record.plantWaterings} times`;
  const head = `I kept count: you watered the cactus ${cactusWord} and me ${plantWord},`;
  const tail = `so I've filed for emancipation from this ${record.windowsill}.`;
  return `${head} ${tail}`;
}

function checkComplaint(text) {
  if (typeof text !== "string") throw new Error("complaint must be text");
  const trimmed = text.trim();
  if (trimmed.length < 1 || trimmed.length > 140) {
    throw new Error(`complaint must be 1-140 characters, got ${trimmed.length}`);
  }
  if (trimmed.includes("\n") || trimmed.includes("\r")) {
    throw new Error("complaint must be a single line");
  }
  if (!trimmed.endsWith(".")) {
    throw new Error("complaint must end with a period, like a filed motion");
  }
  return trimmed;
}

const complaint = checkComplaint(tallySentence(ledger));

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), complaint + "\n", "utf8");
