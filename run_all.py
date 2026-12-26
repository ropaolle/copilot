import argparse
import shutil
import subprocess
import sys
import tempfile
import time
from pathlib import Path


ROOT = Path(__file__).resolve().parent
DEFAULT_INPUT = "1113222113"


def run_solution(name, command, input_sequence):
    started = time.perf_counter()
    completed = subprocess.run(
        [*command, input_sequence],
        capture_output=True,
        text=True,
    )
    if completed.returncode != 0:
        raise RuntimeError(
            f"{name} exited with status {completed.returncode}: "
            f"{completed.stderr.strip()}"
        )
    elapsed = time.perf_counter() - started
    output = completed.stdout.strip()
    if not output.isdecimal():
        raise RuntimeError(f"{name} returned unexpected output: {output!r}")
    return int(output), elapsed


def main():
    parser = argparse.ArgumentParser(
        description="Run all Day 10 solutions and compare their execution times."
    )
    parser.add_argument(
        "input",
        nargs="?",
        default=DEFAULT_INPUT,
        help="starting digit sequence (default: %(default)s)",
    )
    args = parser.parse_args()
    if not args.input or not all("0" <= digit <= "9" for digit in args.input):
        parser.error("input must contain only digits")

    rustc = shutil.which("rustc")
    if rustc is None:
        raise SystemExit("rustc is required to compile and run day10.rs")

    with tempfile.TemporaryDirectory(prefix="aoc-day10-") as temporary_directory:
        rust_binary = Path(temporary_directory) / "day10"
        subprocess.run(
            [
                rustc,
                "--edition=2021",
                "-O",
                str(ROOT / "day10.rs"),
                "-o",
                str(rust_binary),
            ],
            check=True,
        )

        solutions = [
            ("JavaScript", ["node", str(ROOT / "day10.js")]),
            ("Python", [sys.executable, str(ROOT / "day10.py")]),
            ("Rust", [str(rust_binary)]),
        ]

        results = {}
        for name, command in solutions:
            length, elapsed = run_solution(name, command, args.input)
            results[name] = (length, elapsed)

        slowest_time = max(elapsed for _, elapsed in results.values())
        fastest_time = min(elapsed for _, elapsed in results.values())
        print(
            f"{'Option':10}  {'Length':>10}  {'Time':>10}  "
            f"{'Speedup vs slowest':>18}  {'Slower vs fastest':>18}"
        )
        for name, (length, elapsed) in results.items():
            speedup = (slowest_time - elapsed) / slowest_time * 100
            slowdown = (elapsed - fastest_time) / fastest_time * 100
            print(
                f"{name:10}  {length:>10}  {elapsed:>9.6f}s  "
                f"{speedup:>17.2f}%  {slowdown:>17.2f}%"
            )

        lengths = {name: length for name, (length, _) in results.items()}
        if len(set(lengths.values())) != 1:
            raise SystemExit(f"Solutions disagree: {lengths}")
        print("All solutions agree.")


if __name__ == "__main__":
    main()
