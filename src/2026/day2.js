function part1(contents, split) {
    let instructions = contents.trim();
    let total = 0;
    let pattern = 'roygbv';
    let index = 0;
    for(let i = 0; i < instructions.length; i++) {
        let instruction = instructions[i];
        while(true) {
            total++;
            if(pattern[++index % pattern.length] != instruction) continue;
            break;
        }
    }
    console.log('Answer to Part 1:', total);
}

function part2(contents, split) {
    let instructions = contents.trim().split('');
    let total = 0;
    let index = 0;
    while(instructions.length > 0) {
        let result = getGreatestDistance(index, instructions);
        total += result[0];
        index = result[1];
    }
    console.log('Answer to Part 2:', total);
}

function getGreatestDistance(index, instructions) {
    let pattern = 'roygbv';
    for(let distance = 6; distance > 0; distance--) {
        let next = (index + distance) % pattern.length;
        let found = instructions.indexOf(pattern[next]);
        if(found != -1) {
            instructions.splice(found, 1);
            return [ distance, next ];
        }
    }
    console.log('failed');
}

module.exports = { part1, part2 };