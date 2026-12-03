const { parseGrid, walkGrid } = require('../utils/grid-utils');

function part1(contents, split) {
    let grid = parseGrid(split);
    let squares = 0;
    walkGrid(grid, (y, x) => {
        if(grid[y][x] == '#') {
            for(let j = x+1; j < grid[0].length; j++) {
                if(grid[y][j] == '#') {
                    let distance = j-x;
                    if(y+distance >= grid.length) continue;
                    if(grid[y+distance][x] == '#' && grid[y+distance][j] == '#') squares++;
                }
            }
        }
    });
    console.log('Answer to Part 1:', squares);
}

function part2(contents, split) {
    let grid = parseGrid(split);
    let squares = 0;
    walkGrid(grid, (y, x) => {
        if(grid[y][x] == '#') {
            walkGrid(grid, y, x+1, (j, k) => {
                if(grid[j][k] == '#') {
                    let xDistance = k-x;
                    let yDistance = j-y;
                    if(j+xDistance >= grid.length || x-yDistance < 0) return;
                    if(grid[j+xDistance][k-yDistance] == '#' && grid[y+xDistance][x-yDistance] == '#') squares++;
                }
            });
        }
    })
    console.log('Answer to Part 2:', squares);
}

module.exports = { part1, part2 };