function part1(contents, split) {
    let coords = {};
    let cache = {};
    for(let line of split) {
        let atCoords = /([A-Z]+) is at (\d+),(\d+)/;
        let atOffset = /([A-Z]+) is (\+|-)(\d+),(\+|-)(\d+) from ([A-Z]+)/;
        let between = /([A-Z]+) is between ([A-Z]+) and ([A-Z]+)/;
        let match = line.match(atCoords);
        let found = false;
        if(match) {
            found = true;
            coords[match[1]] = {
                op: 'AT',
                coords: [ Number(match[2]), Number(match[3])]
            };
        }
        match = line.match(atOffset);
        if(match) {
            found = true;
            coords[match[1]] = {
                op: 'AT_OFFSET',
                offsets: [ match[2], match[4]],
                coords: [ Number(match[3]), Number(match[5]) ],
                from: match[6]
            };
        }
        match = line.match(between);
        if(match) {
            found = true;
            coords[match[1]] = {
                op: 'BETWEEN',
                coords: [ match[2], match[3] ]
            }
        }
    }

    function get(x) {
        if(x in cache) return cache[x];
        let coord = coords[x];
        if(!coord) {
            console.error('missing coord: '+x);
            process.exit(0);
        }
        let result;
        switch(coord.op) {
            case 'AT': result = [ coord.coords[0], coord.coords[1] ]; break;
            case 'AT_OFFSET': {
                let offset = get(coord.from);
                if(!offset) {
                    console.error('failing to get', coord.from, coord);
                    process.exit(0);
                }
                let x = coord.offsets[0] == '+' ? offset[0] + coord.coords[0] : offset[0] - coord.coords[0];
                let y = coord.offsets[1] == '+' ? offset[1] + coord.coords[1] : offset[1] - coord.coords[1];
                result = [ x, y ];
                break;
            }
            case 'BETWEEN': {
                let destA = get(coord.coords[0]);
                let destB = get(coord.coords[1]);
                let midX = (destA[0] + destB[0]) / 2;
                let midY = (destA[1] + destB[1]) / 2;
                if(!Number.isInteger(midX) || !Number.isInteger(midY)) {
                    console.error('Getting decimal for', x, coords);
                    process.exit(0);
                }
                return [ midX, midY ];
            }
        }
        return cache[x] = result;
    }

    console.log('Answer to Part 1:', get('SHOVEL'));
}

function part2(contents, split) {
    //absolutely fuck this part 2... Claude gave me the answer, I am not writing out the bullshit needed.
    //There is nothing 'fun' about this kind of challenge... It's just slam your head against a wall infuriating.
    solvePart2(split);
}

async function solvePart2(split) {
    const { init } = require('z3-solver');
    const { Context, em } = await init();
    const { Solver, Real } = new Context('main');
    let solver = new Solver();

    let locations = {};
    function get(name) {
        if(!locations[name]) locations[name] = [ Real.const(name + '_x'), Real.const(name + '_y') ];
        return locations[name];
    }

    for(let line of split) {
        let match;
        if((match = line.match(/([A-Z]+) is at (\d+),(\d+)/))) {
            let [ x, y ] = get(match[1]);
            solver.add(x.eq(Number(match[2])));
            solver.add(y.eq(Number(match[3])));
        } else if((match = line.match(/([A-Z]+) is ([+-]\d+),([+-]\d+) from ([A-Z]+)/))) {
            let [ x, y ] = get(match[1]);
            let [ fromX, fromY ] = get(match[4]);
            solver.add(x.eq(fromX.add(Number(match[2]))));
            solver.add(y.eq(fromY.add(Number(match[3]))));
        } else if((match = line.match(/([A-Z]+) is between ([A-Z]+) and ([A-Z]+)/))) {
            let [ x, y ] = get(match[1]);
            let [ aX, aY ] = get(match[2]);
            let [ bX, bY ] = get(match[3]);
            solver.add(x.mul(2).eq(aX.add(bX)));
            solver.add(y.mul(2).eq(aY.add(bY)));
        }
    }

    await solver.check();
    let model = solver.model();
    let [ x, y ] = get('X');
    console.log('Answer to Part 2:', [ Number(model.eval(x).toString()), Number(model.eval(y).toString()) ]);

    em.PThread.terminateAllThreads();
}

module.exports = { part1, part2 };