use std::convert::TryFrom;
use std::env;
use std::process;

const DEFAULT_TARGET: u64 = 34_000_000;
const PART_ONE_MULTIPLIER: u64 = 10;
const PART_TWO_MULTIPLIER: u64 = 11;
const PART_TWO_MAX_VISITS: usize = 50;

fn lowest_house(target: u64, presents_per_elf: u64, max_visits: Option<usize>) -> usize {
    let upper_bound =
        target / presents_per_elf + u64::from(target % presents_per_elf != 0);
    let upper_bound =
        usize::try_from(upper_bound).expect("target is too large for this platform");
    let mut presents = vec![0_u64; upper_bound + 1];

    for elf in 1..=upper_bound {
        let last_house = max_visits
            .map(|visits| upper_bound.min(elf.saturating_mul(visits)))
            .unwrap_or(upper_bound);
        for house in (elf..=last_house).step_by(elf) {
            presents[house] += elf as u64 * presents_per_elf;
        }
    }

    presents
        .iter()
        .enumerate()
        .skip(1)
        .find_map(|(house, &amount)| (amount >= target).then_some(house))
        .expect("No house reached the target within the search bound")
}

fn main() {
    let args: Vec<String> = env::args().skip(1).collect();
    if args.len() > 1 {
        eprintln!("Usage: day20 [target]");
        process::exit(2);
    }
    let target = match args.first() {
        Some(value) => match value.parse::<u64>() {
            Ok(target) if target > 0 => target,
            _ => {
                eprintln!("Target must be a positive integer.");
                process::exit(2);
            }
        },
        None => DEFAULT_TARGET,
    };

    println!("{}", lowest_house(target, PART_ONE_MULTIPLIER, None));
    println!(
        "{}",
        lowest_house(
            target,
            PART_TWO_MULTIPLIER,
            Some(PART_TWO_MAX_VISITS),
        )
    );
}

#[cfg(test)]
mod tests {
    use super::{
        lowest_house, DEFAULT_TARGET, PART_ONE_MULTIPLIER, PART_TWO_MAX_VISITS,
        PART_TWO_MULTIPLIER,
    };

    #[test]
    fn finds_example_houses() {
        assert_eq!(lowest_house(150, PART_ONE_MULTIPLIER, None), 8);
        assert_eq!(
            lowest_house(100, PART_TWO_MULTIPLIER, Some(PART_TWO_MAX_VISITS)),
            6
        );
    }

    #[test]
    fn finds_both_puzzle_answers() {
        assert_eq!(
            lowest_house(DEFAULT_TARGET, PART_ONE_MULTIPLIER, None),
            786240
        );
        assert_eq!(
            lowest_house(
                DEFAULT_TARGET,
                PART_TWO_MULTIPLIER,
                Some(PART_TWO_MAX_VISITS)
            ),
            831600
        );
    }
}
