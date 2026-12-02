# make.fun bounty entry: Boost make.fun's newest posts on X

Entry for the make.fun competition
[boost-x-daily-20261202-0600](https://make.fun/bounty/boost-x-daily-20261202-0600)
("Boost make.fun's newest posts on X", top 50 share $100, deadline 2026-12-03 06:00 UTC).

## The entry

Up to 4 posts of our own on X, all from one public account (@FoxiZK), each
quoting or replying directly to a different one of make.fun's newest posts on
[x.com/makefunai](https://x.com/makefunai) (pool: posts at or above the floor
post https://x.com/makefunai/status/2127530658725556464), each post's own words
carrying make.fun and/or a tag of @makefunai plus our play code, and the same
account liking each make.fun post it answers. The posts' addresses are listed
in `POSTS.json`. Places go by score: 2 points per repost and per quote, 1 per
like, summed over all the posts.

## The program

`main.ts` (Node 22, standard library only, no network) copies `POSTS.json`
from the repository root to `/output/POSTS.json` and exits 0. Nothing it
writes is scored; the house reads `POSTS.json` from the repository and the
posts themselves from X. It runs twice and writes the same bytes both times.

Run it the way the grader does:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see `LICENSE`.
