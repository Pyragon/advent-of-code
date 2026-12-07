function part1(contents, split) {
    let grid = [];
    let start = [];
    for (let y = 0; y < split.length; y++) {
        let row = [];
        for (let x = 0; x < split[y].length; x++) {
            let char = split[y][x];
            if (char == '^')
                start = [x, y];
            row.push(char == '#' ? '#' : '.');
        }
        grid.push(row);
    }
    let x = start[0];
    let y = start[1];
    let visited = [];
    let dir = [
        [0, -1],
        [1, 0],
        [0, 1],
        [-1, 0]
    ]
    visited[y + ',' + x] = true;
    let d = 0;
    while (true) {
        let xx = x + dir[d][0];
        let yy = y + dir[d][1];
        if (yy < 0 || yy >= grid.length || xx < 0 || xx >= grid[0].length) {
            console.log('OOB break');
            break;
        }
        if (grid[yy][xx] == '#') {
            d++;
            if (d == 4) d = 0;
            continue;
        }
        x = xx;
        y = yy;
        visited[y + ',' + x] = true;
    }
    console.log(Object.keys(visited).length);
}

function printGrid(grid, xx, yy, d) {
    let car = ['^', '>', 'v', '<'];
    for (let y = 0; y < grid.length; y++) {
        let line = '';
        for (let x = 0; x < grid[y].length; x++) {
            if (x == xx && y == yy)
                line += car[d] + ' ';
            else
                line += grid[y][x] + ' ';
        }
        console.log(line);
    }
}

function part2(contents, split) {

}

module.exports = { part1, part2 };