import unittest

from day20 import (
    DEFAULT_TARGET,
    PART_ONE_MULTIPLIER,
    PART_TWO_MAX_VISITS,
    PART_TWO_MULTIPLIER,
    lowest_house,
)


class InfiniteElvesTests(unittest.TestCase):
    def test_finds_example_houses(self):
        self.assertEqual(lowest_house(150, PART_ONE_MULTIPLIER), 8)
        self.assertEqual(
            lowest_house(100, PART_TWO_MULTIPLIER, PART_TWO_MAX_VISITS),
            6,
        )

    def test_finds_both_puzzle_answers(self):
        self.assertEqual(
            lowest_house(DEFAULT_TARGET, PART_ONE_MULTIPLIER),
            786240,
        )
        self.assertEqual(
            lowest_house(
                DEFAULT_TARGET,
                PART_TWO_MULTIPLIER,
                PART_TWO_MAX_VISITS,
            ),
            831600,
        )


if __name__ == "__main__":
    unittest.main()
