function part1(contents, split) {
    let sues = [];
    //Sue 1: children: 1, cars: 8, vizslas: 7
    for(let line of split) {
        let index = line.indexOf(':');
        let num = Number(line.slice(0, index).match(/Sue (\d+)/)[1]);
        let data = line.slice(index + 2);
        data = data.split(', ');
        let info = {};
        for(let dataPoint of data) {
            let match = dataPoint.match(/(\w+): (\d+)/);
            info[match[1]] = Number(match[2]);
        }
        sues[num] = info;
    }
    let correct = {
        children: 3,
        cats: 7,
        samoyeds: 2,
        pomeranians: 3,
        akitas: 0,
        vizslas: 0,
        goldfish: 5,
        trees: 3,
        cars: 2,
        perfumes: 1
    };
    s: for(let i = 1; i < sues.length; i++) {
        for(let key of Object.keys(sues[i])) {
            if(correct[key] != sues[i][key]) continue s;
        }
        console.log('Answer to Part 1: '+i);
        break;
    }
}

function part2(contents, split) {
    let sues = [];
    //Sue 1: children: 1, cars: 8, vizslas: 7
    for(let line of split) {
        let index = line.indexOf(':');
        let num = Number(line.slice(0, index).match(/Sue (\d+)/)[1]);
        let data = line.slice(index + 2);
        data = data.split(', ');
        let info = {};
        for(let dataPoint of data) {
            let match = dataPoint.match(/(\w+): (\d+)/);
            info[match[1]] = Number(match[2]);
        }
        sues[num] = info;
    }
    let correct = {
        children: 3,
        cats: 7,
        samoyeds: 2,
        pomeranians: 3,
        akitas: 0,
        vizslas: 0,
        goldfish: 5,
        trees: 3,
        cars: 2,
        perfumes: 1
    };
    s: for(let i = 1; i < sues.length; i++) {
        for(let key of Object.keys(sues[i])) {
            if(key == 'trees' || key == 'cats') {
                if(sues[i][key] <= correct[key]) continue s;
            } else if(key == 'pomeranians' || key == 'goldfish') {
                if(sues[i][key] >= correct[key]) continue s;
            } else if(correct[key] != sues[i][key]) continue s;
        }
        console.log('Answer to Part 2: '+i);
        break;
    }
}

module.exports = { part1, part2 };