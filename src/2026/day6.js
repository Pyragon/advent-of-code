function part1(contents, split) {
    let map = {};
    for(let line of split) {
        let [ id, connectionsLine ] = line.split('-');
        let connections = connectionsLine.split(',');
        if(!map[id]) map[id] = [];
        for(let connection of connections) {
            map[id].push(connection);
            if(!map[connection]) map[connection] = [];
            map[connection].push(id);
        }
    }
    let corners = [];
    for(let key of Object.keys(map)) {
        if(map[key].length == 2) corners.push(key);
    }
    let count = {};
    for(let corner of corners) {
        let distances = bfs(corner, map);
        for(let id of Object.keys(distances)) {
            if(!count[id]) count[id] = 0;
            if(distances[id] == 40) count[id]++;
        }
    }
    for(let id of Object.keys(count)) {
        if(count[id] == 4) {
            console.log('Answer to Part 1:', id);
            break;
        }
    }
}

function bfs(start, map) {
    let distances = { [start]: 0};
    let queue = [start];
    while(queue.length > 0) {
        let item = queue.shift();
        for(let neighbour of map[item]) {
            if(neighbour in distances) continue;
            distances[neighbour] = distances[item]+1;
            queue.push(neighbour);
        }
    }
    return distances;
}

function part2(contents, split) {
    let map = {};
    for(let line of split) {
        let [ id, connectionsLine ] = line.split('-');
        let connections = connectionsLine.split(',');
        if(!map[id]) map[id] = [];
        for(let connection of connections) {
            map[id].push(connection);
            if(!map[connection]) map[connection] = [];
            map[connection].push(id);
        }
    }
    let corners = [];
    for(let key of Object.keys(map)) {
        if(map[key].length == 2) corners.push(key);
    }
    let distanceToMiddle = Math.sqrt(Object.keys(map).length) - 1;
    let distA = bfs(corners[0], map);
    let pos = {};
    for(let i = 1; i < corners.length; i++) {
        if(distA[corners[i]] == 40) {
            let distB = bfs(corners[i], map);
            for(let id of Object.keys(map)) {
                let c = (distA[id] - distB[id] + distanceToMiddle) / 2;
                let r = distA[id] - c;
                pos[id] = [r, c];
            }
            break;
        }
    }

    let orientations = [
        ([r, c]) => [ r,  c],
        ([r, c]) => [ c,  r],
        ([r, c]) => [-r,  c],
        ([r, c]) => [ r, -c],
        ([r, c]) => [-r, -c],
        ([r, c]) => [-c,  r],
        ([r, c]) => [ c, -r],
        ([r, c]) => [-c, -r],
    ];

    let targets = { '1': [47, 30], '2': [29, 59], '3': [56, 35] };

    for(let turn of orientations) {
        let [x1, y1] = turn(pos['1']);

        let dx = targets['1'][0] - x1;
        let dy = targets['1'][1] - y1;

        let [x2, y2] = turn(pos['2']);
        let [x3, y3] = turn(pos['3']);
        x2 += dx; y2 += dy;
        x3 += dx; y3 += dy;

        if(x2 == targets['2'][0] && y2 == targets['2'][1] &&
        x3 == targets['3'][0] && y3 == targets['3'][1]) {
            let [x, y] = turn(pos['2026']);
            x += dx;
            y += dy;
            console.log('Answer to Part 2:', `${x},${y}`);
        }
    }
}

module.exports = { part1, part2 };