import * as fs from "node:fs";

// One-line excuse for skipping the gym today — the renewal is the workout.
// The joke is a twist on the auto-renewal: the membership charged
// itself this morning, so the owner treats the payment as the workout
// already done — the universe itself saying enough for one day. One
// specific vivid detail (the renewal), a turn nobody sees coming,
// and the payoff lands on the last few words. The line stays a plain
// sentence a real person would actually say, grounded in a
// recognisable reason: the charge hit, so the day is already won.
const text =
  "My gym membership auto-renewed this morning, which I take as the universe saying I have already done enough for one day.";

// Gate: one line, 1-200 characters, UTF-8, not only whitespace.
// The line is 120 characters, all ASCII, so it is 120 bytes with no
// trailing newline — exactly what the gate counts. ASCII-only also
// means a smaller text wins an exact tie on the leaderboard.
if (text.length !== 120) {
  throw new Error(`Expected the 120-character excuse, got ${text.length}`);
}
if (text.length < 1 || text.length > 200) {
  throw new Error(`Expected 1-200 characters, got ${text.length}`);
}
if (text.trim().length === 0) {
  throw new Error("Entry must not be only whitespace");
}
if (text.includes("\n") || text.includes("\r")) {
  throw new Error("Entry must be a single line");
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", text, "utf8");
