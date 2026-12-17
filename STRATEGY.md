# Strategy

The program is built around a single pass. Reading the whole file once, splitting it into lines, and walking the rows a single time with a Set for membership keeps the work proportional to the input and nothing more: no sorting, no second scan, no per-row string surgery. Rows are compared as whole lines exactly as they arrived, which is both the fastest comparison available and the one the brief asks for.

Correctness edges are handled where they occur rather than in a cleanup phase. The header is separated before the loop so it prints once and can never be deduplicated away or duplicated by a matching data row. One trailing empty line is dropped before processing, so a file that simply ends with a newline does not gain a phantom empty row. The output joins the kept lines and ends with a newline, so every output line is terminated.

Leanness and clarity are the same choice here. Names say what they hold, the one comment block states the contract, and there are no dependencies, flags, or dead branches. A reader can verify the dedupe logic in one glance, and there is nothing in the file that does not serve the task.
