function part1(contents, split) {
    let seed = split[0].split(': ')[1];
    let start = Number(split[1].split(': ')[1]);
    let length = Number(split[2].split(': ')[1]);
    let index = 0;
    while(seed.length < start+length) {
        let add = '';
        for(let i = index; i < index+index+1; i++) {
            add += seed[i];
        }
        index++;
        seed += add.split('').reverse().join('');
        // console.log(seed);
    }
    console.log('Answer to Part 1:', seed.substring(start-1, start+length-1));
}

function part2(contents, split) {
    let seed = split[0].split(': ')[1];
    let start = Number(split[1].split(': ')[1]) + 100000000000000;
    let length = Number(split[2].split(': ')[1]);

    let password = '';
    for(let i = 0; i < length; i++)
        password += letterAt(seed, start + i);

    console.log('Answer to Part 2:', password);
}

//claude:
// Finds the letter at a position (counting from 1, like the puzzle does)
// without building the string.
function letterAt(seed, position) {
    // Keep tracing back until we land inside the seed.
    while(position > seed.length) {

        // Find which step added this position.
        // 'length' is how long the string was before that step.
        let step = 1;
        let length = seed.length;
        while(length + step < position) {
            length += step;
            step++;
        }

        // Step N added N letters at positions length+1 .. length+N.
        // How far into that new block are we? (0 = first new letter)
        let offset = position - length - 1;

        // Step N copied positions N .. 2N-1, and wrote them backwards.
        // So the first new letter is a copy of position 2N-1,
        // the second is a copy of 2N-2, and so on.
        position = (2 * step - 1) - offset;
    }

    // Inside the seed now, so just read the letter.
    return seed[position - 1];
}

module.exports = { part1, part2 };