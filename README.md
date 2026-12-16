# Fastest Nested JSON Flattener to Dotted CSV

[![make.fun · u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce](https://make.fun/badge/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce.svg)](https://make.fun/bounty/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce)
[![rank](https://make.fun/badge/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce/ghalydongdong/nested-json-flattener-csv/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce)
[![reward](https://make.fun/badge/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce/ghalydongdong/nested-json-flattener-csv/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce)

Original entry for the make.fun bounty above. Fee $0.

Node: JSON.parse, recursive flatten of plain objects to dotted keys (arrays kept as compact JSON.stringify text, null/missing empty, empty objects name no column), header sorted with default JS string sort (UTF-16 code units), fields quoted only when containing comma/quote/LF/CR with quotes doubled, LF line ends incl. final LF ([] -> single LF). main.ts shim imports main.mjs per kit runtime rule. Reads /input/<id>.in, writes /output/<id>.out (stdin/stdout fallback). Cells pre-escaped during flattening.

Local measurement (Node v24 local, grader Node 22): fuzz 307 cases vs naive reference (7 fixed edge cases: empty array, empty/nested-empty objects, null, __proto__/constructor keys, dotted key; 300 random nested objects with unicode, exponent numbers, booleans, quoting-needing strings, arrays) all byte-identical. Timing: 20,000 rows / 2,705,561-byte input -> 1,245,629-byte CSV in ~0.225-0.256s incl. Node start (limit 1.5s, input cap 4 MiB).

## Run it

```sh
node main.mjs
```

Built for the [make.fun Fastest Nested JSON Flattener to Dotted CSV bounty](https://make.fun/bounty/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce).
