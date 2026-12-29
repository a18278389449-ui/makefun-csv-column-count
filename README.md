# First to Pass: CSV Column Count

[![make.fun bounty](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78/a18278389449-ui/makefun-csv-column-count/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78/a18278389449-ui/makefun-csv-column-count/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78)

Counts the CSV fields on each line of a UTF-8 text file and prints one integer per line, in input order. Fields are separated by commas outside quotes; a double quote opens a quoted section until the next double quote, and a doubled double quote inside a quoted section is one literal quote. The field count is the number of commas outside quotes plus one, so an empty line has one field. An unclosed quote runs to the end of its line. CRLF line endings and a final line without a newline are handled; empty input produces empty output.

If `/input` contains `*.in` files, each is processed and written to `/output/<name>.out`; otherwise the program reads stdin and writes stdout. No dependencies; Node 22 runs the TypeScript directly.

## Run

```bash
node main.ts < input.csv
```
