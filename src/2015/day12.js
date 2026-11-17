function part1(contents, split) {
    let data = JSON.parse(contents.trim());
    console.log('Answer to Part 1: '+traverse(data));
}

function traverse(obj, part2) {
    if(part2 && !Array.isArray(obj) && typeof obj == 'object' && Object.values(obj).includes('red')) return 0;
    let total = 0;
    if(!Array.isArray(obj))
    obj = Object.values(obj);
    for(let value of obj) {
        if(typeof value == 'number')
            total += value;
        else if(Array.isArray(value)) {
            let val = traverse(value, part2);
            total += val;
        } else if(typeof value == 'object') {
            let val = traverse(value, part2);
            total += val;
        }
    }
    return total;
}

function part2(contents, split) {
    let data = JSON.parse(contents.trim());
    console.log('Answer to Part 2: '+traverse(data, true));
}

module.exports = { part1, part2 };