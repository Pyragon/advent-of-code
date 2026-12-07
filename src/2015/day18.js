function part1(contents, split) {
    let grid = [];
    for(let y = 0; y < split.length; y++) {
        if(!grid[y]) grid[y] = [];
        for(let x = 0; x < split[y].length; x++) {
            grid[y][x] = split[y][x];
        }
    }
    // showGrid(grid);
    for(let i = 0; i < 100; i++) {
        grid = animate(grid);
    }
    // console.log('------------------');
    // showGrid(grid);
    let on = 0;
    for(let y = 0; y < split.length; y++) {
        for(let x = 0; x < split[y].length; x++) {
            if(grid[y][x] == '#') on++;
        }
    }
    console.log('Answer to Part 1: '+on);
}

function showGrid(grid) {
    for(let y = 0; y < grid.length; y++) {
        let line = '';
        for(let x = 0; x < grid[y].length; x++)
            line += grid[y][x];
        console.log(line);
    }
}

function animate(grid, part2=false) {
    let newGrid = [];
    for(let y = 0; y < grid.length; y++) {
        if(!newGrid[y]) newGrid[y] = [];
        for(let x = 0; x < grid[y].length; x++) {
            if(((y == 0 && x == 0) || (y == 0 && x == grid[0].length-1) || (y == grid.length-1 && x == 0) || (y == grid.length-1 && x == grid[0].length-1)) && part2) {
                newGrid[y][x] = '#';
                continue;
            }
            let neighbours = 0;
            for(let y2 = -1; y2 <= 1; y2++) {
                for(let x2 = -1; x2 <= 1; x2++) {
                    let diffY = y + y2;
                    let diffX = x + x2;
                    if(diffY < 0 || diffY >= grid.length || diffX < 0 || diffX >= grid[0].length || (x2 == 0 && y2 == 0)) continue;
                    if(grid[diffY][diffX] == '#') neighbours++;
                }
            }
            if(grid[y][x] == '#')
                newGrid[y][x] = (neighbours == 2 || neighbours == 3) ? '#' : '.';
            else
                newGrid[y][x] = neighbours == 3 ? '#' : '.';
        }
    }
    return newGrid;
}

function part2(contents, split) {
    let grid = [];
    for(let y = 0; y < split.length; y++) {
        if(!grid[y]) grid[y] = [];
        for(let x = 0; x < split[y].length; x++) {
            grid[y][x] = split[y][x];
        }
    }
    grid[0][0] = '#';
    grid[0][grid[0].length-1] = '#';
    grid[grid.length-1][0] = '#';
    grid[grid.length-1][grid[0].length-1] = '#';
    // showGrid(grid);
    for(let i = 0; i < 100; i++) {
        grid = animate(grid, true);
        // console.log('------------------');
        // showGrid(grid);
    }
    let on = 0;
    for(let y = 0; y < split.length; y++) {
        for(let x = 0; x < split[y].length; x++) {
            if(grid[y][x] == '#') on++;
        }
    }
    console.log('Answer to Part 2: '+on);
}

module.exports = { part1, part2 };