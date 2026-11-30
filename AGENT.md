# AGENT.md — gym-excuse-one-line

## What this is

A Makefun entry for "The Funniest Gym Excuse"
(https://make.fun/bounty/u-ronigrv-the-funniest-gym-excuse-59c7324c):
one line of text, an excuse for skipping the gym today.

## The line

"My gym membership auto-renewed this morning, which I take as the universe saying I have already done enough for one day."

120 characters, ASCII only, no trailing newline.

## What main.ts does

Writes exactly that line to `/output/entry.txt`, after guarding the
gate: one line, 1–200 characters, UTF-8, not only whitespace.

## Run

```sh
node main.ts
```
