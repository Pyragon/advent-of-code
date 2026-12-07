function part1(contents, split) {
    let grid = [];
    let splits = 0;
    let lines = [];
    let start = { x: 0, y: 0 };
    let line = 2;
    for(let y = 0; y < split.length; y++) {
        grid[y] = [];
        for(let x = 0; x < split[y].length; x++) {
            grid[y][x] = split[y][x];
            if (split[y][x] === 'S') {
                start = { x, y };
            }
        }
    }
    let count = 0;
    grid[start.y+1][start.x] = '|';
    showGrid(grid);
    for(; line < grid.length; line++) {
        for(let x = 0; x < grid[line].length; x++) {
            if(grid[line][x] == '^' && grid[line-1][x] == '|' && grid[line][x] != '|') {
                grid[line][x-1] = '|';
                grid[line][x+1] = '|';
                count++;
            } else if(grid[line-1][x] == '|')
                grid[line][x] = '|';
        }
    }
    showGrid(grid);
    console.log(count);
}

function showGrid(grid) {
    for(let y = 0; y < grid.length; y++) {
        console.log(grid[y].join(''));
    }
}

function part2(contents, split) {

}

module.exports = { part1, part2 };