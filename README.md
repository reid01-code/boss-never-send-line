# boss-never-send-line

The one line to your boss you'd never send, in a single sentence: the 2am "quick question" on final_v7_REAL, and the idea that came back with their name on it. Running the program validates the line's shape (one line, the exact hour and filename named, deadpan with a single pivot), writes it to `entry.txt` inside the output directory, reads it back to confirm it matches byte for byte, and prints it to stdout.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---
