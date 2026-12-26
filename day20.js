const DEFAULT_TARGET = 34000000;
const PART_ONE_MULTIPLIER = 10;
const PART_TWO_MULTIPLIER = 11;
const PART_TWO_MAX_VISITS = 50;

function lowestHouse(target, presentsPerElf, maxVisits = null) {
  if (!Number.isSafeInteger(target) || target <= 0) {
    throw new RangeError("target must be a positive safe integer");
  }
  if (!Number.isSafeInteger(presentsPerElf) || presentsPerElf <= 0) {
    throw new RangeError("presentsPerElf must be a positive safe integer");
  }
  if (maxVisits !== null && (!Number.isSafeInteger(maxVisits) || maxVisits <= 0)) {
    throw new RangeError("maxVisits must be a positive safe integer");
  }

  const upperBound = Math.ceil(target / presentsPerElf);
  const presents = new Float64Array(upperBound + 1);

  for (let elf = 1; elf <= upperBound; elf += 1) {
    const lastHouse = maxVisits === null
      ? upperBound
      : Math.min(upperBound, elf * maxVisits);
    for (let house = elf; house <= lastHouse; house += elf) {
      presents[house] += elf * presentsPerElf;
    }
  }

  for (let house = 1; house <= upperBound; house += 1) {
    if (presents[house] >= target) {
      return house;
    }
  }
  throw new Error("No house reached the target within the search bound");
}

function main() {
  const args = process.argv.slice(2);
  if (args.length > 1) {
    console.error("Usage: node day20.js [target]");
    process.exitCode = 2;
    return;
  }
  const targetText = args[0] ?? String(DEFAULT_TARGET);
  if (!/^[1-9]\d*$/.test(targetText)) {
    console.error("Target must be a positive safe integer.");
    process.exitCode = 2;
    return;
  }
  const target = Number(targetText);
  if (!Number.isSafeInteger(target)) {
    console.error("Target must be a positive safe integer.");
    process.exitCode = 2;
    return;
  }

  console.log(lowestHouse(target, PART_ONE_MULTIPLIER));
  console.log(
    lowestHouse(target, PART_TWO_MULTIPLIER, PART_TWO_MAX_VISITS),
  );
}

if (require.main === module) {
  main();
}

module.exports = { lowestHouse };
