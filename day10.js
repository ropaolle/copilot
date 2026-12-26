const DEFAULT_INPUT = "1113222113";
const PART_ONE_ROUNDS = 40;
const PART_TWO_ROUNDS = 50;

function nextSequence(sequence) {
  let result = "";
  for (let index = 0; index < sequence.length;) {
    const digit = sequence[index];
    let end = index + 1;
    while (end < sequence.length && sequence[end] === digit) {
      end += 1;
    }
    result += String(end - index) + digit;
    index = end;
  }
  return result;
}

function lookAndSayLength(input, rounds = PART_ONE_ROUNDS) {
  let sequence = input;
  for (let round = 0; round < rounds; round += 1) {
    sequence = nextSequence(sequence);
  }
  return sequence.length;
}

function main() {
  const args = process.argv.slice(2);
  if (args.length > 1) {
    console.error("Usage: node day10.js [starting-sequence]");
    process.exitCode = 2;
    return;
  }
  const input = args[0] ?? DEFAULT_INPUT;
  if (!/^[0-9]+$/.test(input)) {
    console.error("Starting sequence must contain only digits.");
    process.exitCode = 2;
    return;
  }
  console.log(lookAndSayLength(input, PART_ONE_ROUNDS));
  console.log(lookAndSayLength(input, PART_TWO_ROUNDS));
}

if (require.main === module) {
  main();
}

module.exports = { lookAndSayLength, nextSequence };
