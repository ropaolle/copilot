import unittest

from day10 import look_and_say_length, next_sequence


class LookAndSayTests(unittest.TestCase):
    def test_produces_example_sequence_steps(self):
        sequence = "1"
        for expected in ("11", "21", "1211", "111221", "312211"):
            sequence = next_sequence(sequence)
            self.assertEqual(sequence, expected)

    def test_returns_length_after_requested_number_of_rounds(self):
        self.assertEqual(look_and_say_length("1", 5), 6)

    def test_returns_both_puzzle_answers(self):
        self.assertEqual(look_and_say_length("1113222113", 40), 252594)
        self.assertEqual(look_and_say_length("1113222113", 50), 3579328)


if __name__ == "__main__":
    unittest.main()
