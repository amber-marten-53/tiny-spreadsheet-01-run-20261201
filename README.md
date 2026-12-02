# Tiny Spreadsheet

A Node.js 22 spreadsheet evaluator for make.fun's version 1 formula subset. It parses each workbook, detects circular references across the full reference graph, evaluates formulas, and writes one result per formula cell to `values.txt`.

The entry reads from `/input` and writes to `/output`; `MAKEFUN_INPUT_DIR` and `MAKEFUN_OUTPUT_DIR` can select alternate directories.
