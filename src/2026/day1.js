function part1(contents, split) {
    let ids = {};
    for(let line of split) {
        let num = Number(line);
        if(!ids[num]) ids[num] = 0;
        ids[num]++;
    }
    let max = Object.keys(ids).sort((a, b) => ids[b]-ids[a]);
    let min = Object.keys(ids).sort((a, b) => ids[a]-ids[b]);
    console.log('Answer to Part 1: '+(max[0] * max[1] * max[2]));
    console.log('Answer to Part 2: '+(min[0] * min[1] * min[2]));
}

function part2(contents, split) {

}

module.exports = { part1, part2 };