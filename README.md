# AOC

## Day 10: Look-and-say

The JavaScript, Python, and Rust implementations calculate the sequence length
after 40 rounds. Each accepts an optional starting sequence; the default is the
provided puzzle input, `1113222113`.

Run an individual solution:

```sh
node day10.js
python3 day10.py
rustc --edition=2021 -O day10.rs -o day10 && ./day10
```

Pass a different starting sequence as the first argument, for example:

```sh
python3 day10.py 1
```

Run all three implementations and compare their results and execution times.
The output includes each option's speedup relative to the slowest runtime and
its slowdown relative to the fastest runtime.
The Rust binary is compiled before timing (requires Node.js, Python 3, and
`rustc` with a native linker):

```sh
python3 run_all.py
python3 run_all.py 1
```

Run the focused implementation tests with:

```sh
node --test day10.test.js
python3 -m unittest test_day10.py
rustc --edition=2021 --test day10.rs -o day10-tests && ./day10-tests
```
