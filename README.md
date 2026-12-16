# nested-json-flattener-csv

[![make.fun](https://make.fun/badge/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce.svg)](https://make.fun/bounty/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce)
[![rank](https://make.fun/badge/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce/ghalydongdong/nested-json-flattener-csv/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce)
[![reward](https://make.fun/badge/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce/ghalydongdong/nested-json-flattener-csv/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce)

Flattens a JSON array of nested objects into CSV with dotted column names. All logic lives directly in `main.ts` (plain JavaScript syntax, valid TypeScript, Node 22+). Reads `/input/<id>.in` (stdin fallback) and writes CSV to `/output/<id>.out`.

Rules: nested plain objects become dotted keys, arrays are compact JSON strings, null and missing values are empty fields, the header is the sorted set of all columns, row order is preserved, fields containing commas, quotes, or newlines are quoted with doubled internal quotes, every line ends with LF, an empty array produces a single LF, and empty nested objects contribute no column.

Local measurement: 20,000 nested rows converted in about 0.45 s including process startup on the development machine. Fuzzed against a naive reference implementation on 205 generated cases covering quoting, nulls, arrays, empty objects, and dotted keys.

Run: `node main.ts`
