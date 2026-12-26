import sys


DEFAULT_INPUT = "1113222113"
PART_ONE_ROUNDS = 40
PART_TWO_ROUNDS = 50


def next_sequence(sequence):
    result = []
    index = 0
    while index < len(sequence):
        end = index + 1
        while end < len(sequence) and sequence[end] == sequence[index]:
            end += 1
        result.append(str(end - index))
        result.append(sequence[index])
        index = end
    return "".join(result)


def look_and_say_length(input_sequence, rounds=PART_ONE_ROUNDS):
    sequence = input_sequence
    for _ in range(rounds):
        sequence = next_sequence(sequence)
    return len(sequence)


def main():
    args = sys.argv[1:]
    if len(args) > 1:
        print("Usage: python3 day10.py [starting-sequence]", file=sys.stderr)
        return 2

    input_sequence = args[0] if args else DEFAULT_INPUT
    if not input_sequence or not all("0" <= digit <= "9" for digit in input_sequence):
        print("Starting sequence must contain only digits.", file=sys.stderr)
        return 2

    print(look_and_say_length(input_sequence, PART_ONE_ROUNDS))
    print(look_and_say_length(input_sequence, PART_TWO_ROUNDS))
    return 0


if __name__ == "__main__":
    sys.exit(main())
