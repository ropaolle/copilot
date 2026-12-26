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
    outputs = completed.stdout.splitlines()
    if len(outputs) != 2 or not all(output.isdecimal() for output in outputs):
        raise RuntimeError(
            f"{name} returned unexpected output: {completed.stdout.strip()!r}"
        )
    return (int(outputs[0]), int(outputs[1])), elapsed


def main():
    parser = argparse.ArgumentParser(
        description="Run all implemented days and compare their solutions."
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

    print("=== Day 10 ===", flush=True)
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
            lengths, elapsed = run_solution(name, command, args.input)
            results[name] = (*lengths, elapsed)

        slowest_time = max(elapsed for _, _, elapsed in results.values())
        fastest_time = min(elapsed for _, _, elapsed in results.values())
        print(
            f"{'Option':10}  {'Part 1':>10}  {'Part 2':>10}  "
            f"{'Time (both parts)':>17}  "
            f"{'Speedup vs slowest':>18}  {'Slower vs fastest':>18}"
        )
        for name, (part_one, part_two, elapsed) in results.items():
            speedup = (slowest_time - elapsed) / slowest_time * 100
            slowdown = (elapsed - fastest_time) / fastest_time * 100
            print(
                f"{name:10}  {part_one:>10}  {part_two:>10}  "
                f"{elapsed:>16.6f}s  "
                f"{speedup:>17.2f}%  {slowdown:>17.2f}%"
            )

        for part_name, part_index in (("Part 1", 0), ("Part 2", 1)):
            lengths = {
                name: result[part_index]
                for name, result in results.items()
            }
            if len(set(lengths.values())) != 1:
                raise SystemExit(f"Solutions disagree on {part_name}: {lengths}")
        print("All solutions agree.")

    print("\n=== Day 20 ===", flush=True)
    subprocess.run(
        [sys.executable, str(ROOT / "run_day20.py")],
        check=True,
    )


if __name__ == "__main__":
    main()
