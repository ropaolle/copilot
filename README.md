# AOC

## Day 10: Look-and-say

The JavaScript, Python, and Rust implementations calculate the sequence length
after both 40 rounds (Part 1) and 50 rounds (Part 2). Each accepts an optional
starting sequence; the default is the provided puzzle input, `1113222113`.

Run an individual solution:

```sh
node day10.js
python3 day10.py
rustc --edition=2021 -O day10.rs -o day10 && ./day10
```

Each solution prints the Part 1 and Part 2 lengths on separate lines.

Pass a different starting sequence as the first argument, for example:

```sh
python3 day10.py 1
```

Run all implemented days and compare their solution results. Day 10's
implementations are timed, with speedup relative to the slowest runtime and
slowdown relative to the fastest. The optional argument remains the Day 10
starting sequence; Day 20 runs with its default target.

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

## Day 20: Infinite Elves and Infinite Houses

The JavaScript, Python, and Rust implementations find the first house to
receive enough presents for both parts. Each accepts an optional target; the
default is `34000000`. They print the Part 1 and Part 2 house numbers on
separate lines. The runner compares combined runtimes with speedup relative to
the slowest implementation and slowdown relative to the fastest.

Run an individual solution or compare all three Day 20 implementations:

```sh
node day20.js
python3 day20.py
rustc --edition=2021 -O day20.rs -o day20 && ./day20
python3 run_day20.py
```

Run all implemented days with `python3 run_all.py`.

Pass a different target as the first argument, for example:

```sh
python3 run_day20.py 150
```

Run the focused implementation tests with:

```sh
node --test day20.test.js
python3 -m unittest test_day20.py
rustc --edition=2021 --test day20.rs -o day20-tests && ./day20-tests
```
