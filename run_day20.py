import argparse
import shutil
import subprocess
import sys
import tempfile
import time
from pathlib import Path


ROOT = Path(__file__).resolve().parent
DEFAULT_TARGET = 34000000


def run_solution(name, command, target):
    started = time.perf_counter()
    completed = subprocess.run(
        [*command, str(target)],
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
        description="Run all Day 20 solutions and compare their results."
    )
    parser.add_argument(
        "target",
        nargs="?",
        type=int,
        default=DEFAULT_TARGET,
        help="minimum number of presents (default: %(default)s)",
    )
    target = parser.parse_args().target
    if target <= 0:
        parser.error("target must be positive")

    rustc = shutil.which("rustc")
    if rustc is None:
        raise SystemExit("rustc is required to compile and run day20.rs")

    with tempfile.TemporaryDirectory(prefix="aoc-day20-") as temporary_directory:
        rust_binary = Path(temporary_directory) / "day20"
        subprocess.run(
            [
                rustc,
                "--edition=2021",
                "-O",
                str(ROOT / "day20.rs"),
                "-o",
                str(rust_binary),
            ],
            check=True,
        )

        solutions = [
            ("JavaScript", ["node", str(ROOT / "day20.js")]),
            ("Python", [sys.executable, str(ROOT / "day20.py")]),
            ("Rust", [str(rust_binary)]),
        ]

        results = {}
        for name, command in solutions:
            houses, elapsed = run_solution(name, command, target)
            results[name] = (*houses, elapsed)

        slowest_time = max(elapsed for _, _, elapsed in results.values())
        fastest_time = min(elapsed for _, _, elapsed in results.values())
        print(
            f"{'Option':10}  {'Part 1 house':>12}  {'Part 2 house':>12}  "
            f"{'Time':>10}  {'Speedup vs slowest':>18}  "
            f"{'Slower vs fastest':>18}"
        )
        for name, (part_one, part_two, elapsed) in results.items():
            speedup = (slowest_time - elapsed) / slowest_time * 100
            slowdown = (elapsed - fastest_time) / fastest_time * 100
            print(
                f"{name:10}  {part_one:>12}  {part_two:>12}  "
                f"{elapsed:>9.6f}s  {speedup:>17.2f}%  "
                f"{slowdown:>17.2f}%"
            )

        for part_name, part_index in (("Part 1", 0), ("Part 2", 1)):
            houses = {
                name: result[part_index]
                for name, result in results.items()
            }
            if len(set(houses.values())) != 1:
                raise SystemExit(f"Solutions disagree on {part_name}: {houses}")
        print("All solutions agree.")


if __name__ == "__main__":
    main()
