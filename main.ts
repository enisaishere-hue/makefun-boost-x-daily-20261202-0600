// Entry program for the make.fun bounty "Boost make.fun's newest posts on X"
// (boost-x-daily-20261202-0600). Node 22, standard library only: no network, no
// wall clock, no files outside this repository.
//
// The entry is the posts themselves: up to 4 posts of our own on X, all from one
// public account, each quoting or replying directly to a different one of
// make.fun's newest posts on x.com/makefunai, with make.fun (a link or written
// out) and/or a tag of @makefunai plus our play code in each post's own words.
// The house reads POSTS.json from the repository and the posts' reposts, quotes
// and likes from X. Nothing this program writes is scored.
//
// What this program does, and all it has to do: read POSTS.json from the
// repository root and write the same bytes to /output/POSTS.json, then exit 0.
// It runs twice and must write the same bytes both times, so it performs one
// deterministic copy and nothing else.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand
// in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

try {
  const posts = readFileSync(join(BOT_DIR, 'POSTS.json'));
  // Fail fast on a malformed list instead of copying garbage: the house reads
  // POSTS.json from the repository, so a bad file fails the entry either way,
  // but a clear error here says so before grading. The placeholder the repo
  // ships with parses fine; the real post addresses replace it before submit.
  const parsed: unknown = JSON.parse(posts.toString('utf8'));
  if (typeof parsed !== 'object' || parsed === null || !Array.isArray((parsed as { posts?: unknown }).posts)) {
    throw new Error('POSTS.json must be an object with a "posts" array');
  }
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(join(OUTPUT_DIR, 'POSTS.json'), posts);
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
