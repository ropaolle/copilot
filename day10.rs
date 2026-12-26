use std::env;
use std::process;

const DEFAULT_INPUT: &str = "1113222113";
const ROUNDS: usize = 40;

fn next_sequence(sequence: &str) -> String {
    let digits = sequence.as_bytes();
    let mut result = String::new();
    let mut index = 0;

    while index < digits.len() {
        let digit = digits[index];
        let mut end = index + 1;
        while end < digits.len() && digits[end] == digit {
            end += 1;
        }
        result.push_str(&(end - index).to_string());
        result.push(digit as char);
        index = end;
    }

    result
}

fn look_and_say_length(input: &str, rounds: usize) -> usize {
    let mut sequence = input.to_owned();
    for _ in 0..rounds {
        sequence = next_sequence(&sequence);
    }
    sequence.len()
}

fn main() {
    let mut args = env::args().skip(1);
    let input = args.next().unwrap_or_else(|| DEFAULT_INPUT.to_owned());
    if args.next().is_some() {
        eprintln!("Usage: day10 [starting-sequence]");
        process::exit(2);
    }
    if input.is_empty() || !input.bytes().all(|digit| digit.is_ascii_digit()) {
        eprintln!("Starting sequence must contain only digits.");
        process::exit(2);
    }

    println!("{}", look_and_say_length(&input, ROUNDS));
}

#[cfg(test)]
mod tests {
    use super::{look_and_say_length, next_sequence};

    #[test]
    fn produces_example_steps() {
        let mut sequence = "1".to_owned();
        for expected in ["11", "21", "1211", "111221", "312211"] {
            sequence = next_sequence(&sequence);
            assert_eq!(sequence, expected);
        }
    }

    #[test]
    fn returns_length_after_requested_rounds() {
        assert_eq!(look_and_say_length("1", 5), 6);
    }
}
