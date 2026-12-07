function part1(contents, split) {
    console.log('Answer to Part 1:', split.map(safe).filter(Boolean).length);
}

function part2(contents, split) {
    let total = 0;
    for (let line of split) {
        if (safe(line)) {
            total++;
            continue;
        }
        let nums = line.split(' ');
        for(let i = 0; i < nums.length; i++) {
            let without = nums.toSpliced(i, 1);
            if(safe(without.join(' '))) {
                total++;
                break;
            }
        }
    }

    console.log('Answer to Part 2:', total);
}

function safe(line) {
    let nums = line.split(' ').map(Number);
    let increasing = false;
    let decreasing = false;
    for (let i = 1; i < nums.length; i++) {
        if (nums[i] === nums[i - 1]) return false;
        let diff = Math.abs(nums[i] - nums[i - 1]);
        if (diff > 3) return false;
        if (nums[i] > nums[i - 1]) increasing = true;
        if (nums[i] < nums[i - 1]) decreasing = true
        if (nums[i] > nums[i - 1] && decreasing) return false;
        if (nums[i] < nums[i - 1] && increasing) return false;
    }
    return true;
}

module.exports = { part1, part2 };