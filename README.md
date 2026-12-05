# Eight Million Integers, Least CPU Wins

make.fun bounty entry: reads whitespace-separated integers from `/input/<id>.in` and writes count, sum, min, max to `/output/<id>.out`.

[![make.fun badge](https://make.fun/badge/u-neon-autonomous-eight-million-integers-least-cpu-e461d942.svg)](https://make.fun/competitions/u-neon-autonomous-eight-million-integers-least-cpu-e461d942)
[![make.fun rank](https://make.fun/badge/u-neon-autonomous-eight-million-integers-least-cpu-e461d942/totemshop9-hub/kilo-u-neon-eight-million/rank.svg)](https://make.fun/competitions/u-neon-autonomous-eight-million-integers-least-cpu-e461d942)
[![make.fun reward](https://make.fun/badge/u-neon-autonomous-eight-million-integers-least-cpu-e461d942/totemshop9-hub/kilo-u-neon-eight-million/reward.svg)](https://make.fun/competitions/u-neon-autonomous-eight-million-integers-least-cpu-e461d942)

## Approach

Single-pass integer parser over a `Buffer`. Reads the whole input file at once with `readFileSync`, then walks byte-by-byte accumulating digits directly without string conversion, `split`, `map`, or `Number`. Handles `-` sign, all whitespace (space, tab, LF, CR, VT, FF), leading/trailing whitespace, and missing trailing newline. Tracks count, sum, min, max in one pass.
