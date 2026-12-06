function part1(contents, split) {
    let total = 0;
    for(let line of split) {
        for(let i = 1; i <= line.length; i++) {
            if(testInstruction(line, i)) {
                total += i;
                break;
            }
        }
    }
    console.log('Answer to Part 1:', total);
}

function testInstruction(line, length) {
    let test = line.substring(0, length);
    for(let i = 0; i < length; i++) {
        let set = new Set();
        set.add(test[i]);
        for(let j = length; j < line.length; j++) {
            if(j%length != i) continue;
            set.add(line[j]);
        }
        set.delete('?');
        if(set.size > 1) return false;
    }
    return true;
}

function part2(contents, split) {
    let line = contents.replaceAll('\n', '');
    for(let i = 1; i <= line.length; i++) {
        if(testInstruction(line, i)) {
            console.log('Answer to Part 2:', i);
            break;
        }
    }
}

module.exports = { part1, part2 };