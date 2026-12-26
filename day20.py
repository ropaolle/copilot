import argparse
from array import array


DEFAULT_TARGET = 34000000
PART_ONE_MULTIPLIER = 10
PART_TWO_MULTIPLIER = 11
PART_TWO_MAX_VISITS = 50


def lowest_house(target, presents_per_elf, max_visits=None):
    if target <= 0:
        raise ValueError("target must be positive")
    if presents_per_elf <= 0:
        raise ValueError("presents_per_elf must be positive")
    if max_visits is not None and max_visits <= 0:
        raise ValueError("max_visits must be positive")

    upper_bound = (target + presents_per_elf - 1) // presents_per_elf
    presents = array("Q", [0]) * (upper_bound + 1)

    for elf in range(1, upper_bound + 1):
        last_house = upper_bound
        if max_visits is not None:
            last_house = min(last_house, elf * max_visits)
        for house in range(elf, last_house + 1, elf):
            presents[house] += elf * presents_per_elf

    for house in range(1, upper_bound + 1):
        if presents[house] >= target:
            return house
    raise RuntimeError("No house reached the target within the search bound")


def main():
    parser = argparse.ArgumentParser(
        description="Find the first houses to receive enough presents."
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

    print(lowest_house(target, PART_ONE_MULTIPLIER))
    print(
        lowest_house(
            target,
            PART_TWO_MULTIPLIER,
            PART_TWO_MAX_VISITS,
        )
    )


if __name__ == "__main__":
    main()
