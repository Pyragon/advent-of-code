function parseGrid(split) {
    let grid = [];
    for(let y = 0; y < split.length; y++) {
        grid[y] = [];
        for(let x = 0; x < split[0].length; x++) {
            grid[y][x] = split[y][x];
        }
    }
    return grid;
}

function showGrid(grid) {
    for(let y = 0; y < grid.length; y++) {
        let line = '';
        for(let x = 0; x < grid[y].length; x++) {
            line += grid[y][x];
        }
        console.log(line);
    }
}

function walkGrid(grid, startY, startX, callback) {
    if(typeof startY === 'function') {
        callback = startY;
        startY = 0;
        startX = 0;
    }
    for(let y = startY; y < grid.length; y++) {
        for(let x = startX; x < grid[y].length; x++) {
            callback(y, x, grid[y][x]);
        }
    }
}

function walkGridRow(grid, y, startX, callback) {
    if(typeof startX === 'function') {
        callback = startX;
        startX = 0;
    }
    for(let x = startX; x < grid[y].length; x++) {
        callback(x, grid[y][x]);
    }
}

module.exports = { parseGrid, showGrid, walkGrid, walkGridRow };