function part1(contents, split) {
    let distances = {};
    for(let line of split) {
        let match = line.match(/(\w+) to (\w+) = (\d+)/);
        if(!match) {
            console.log("Invalid distance found.");
            console.log(line);
            process.exit(1);
        }
        let [ _, start, end, distance ] = match;
        if(!distances[start]) distances[start] = {};
        if(!distances[end]) distances[end] = {};
        distances[start][end] = Number(distance);
        distances[end][start] = Number(distance);
    }

    let cities = Object.keys(distances);
    let shortest = Infinity;
    let longest = -Infinity;

    function travel(current, visited, length) {
        if(visited.size == cities.length) {
            if(length < shortest) shortest = length;
            if(length > longest) longest = length;
            return;
        }

        for(let next of cities) {
            if(visited.has(next)) continue;
            let newVisited = new Set(visited);
            newVisited.add(next);
            let distance = distances[current][next];
            travel(next, newVisited, length + distance);
        }
    }

    for(let city of cities)
        travel(city, new Set([city]), 0);

    console.log('Answer to Part 1: '+shortest);
    console.log('Answer to Part 2: '+longest);
}

function part2(contents, split) {

}

module.exports = { part1, part2 };