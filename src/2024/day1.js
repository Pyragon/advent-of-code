function part1(contents, split) {
    let left = [];
    let right = [];
    for(let line of split) {
        let [ l, r ] = line.split('   ');
        left.push(Number(l));
        right.push(Number(r));
    }
    left = left.sort((a, b) => a-b);
    right = right.sort((a, b) => a-b);

    let total = 0;
    for(let i = 0; i < left.length; i++)
        total += Math.abs(left[i]-right[i]);

    console.log('Answer to Part 1:', total);
}

function part2(contents, split) {
    let left = [];
    let right = [];
    for(let line of split) {
        let [ l, r ] = line.split('   ');
        left.push(Number(l));
        right.push(Number(r));
    }

    let count = {};
    for(let i = 0; i < right.length; i++) {
        if(!count[right[i]]) count[right[i]] = 0;
        count[right[i]]++;
    }
    let total = 0;
    for(let i = 0; i < left.length; i++) {
        let num = left[i];
        if(!count[num]) continue;
        total += (num * count[num]);
    }
    console.log('Answer to Part 2:', total);
}

module.exports = { part1, part2 };