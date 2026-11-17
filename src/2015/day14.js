function part1(contents, split) {
    let racers = {};
    for(let line of split) {
        let match = line.match(/([a-zA-Z]+) can fly (\d+) km\/s for (\d+) seconds, but then must rest for (\d+) seconds\./);
        let [ _, reindeer, speed, stamina, rest ] = match;
        racers[reindeer] = { name: reindeer, distance: 0, speed: Number(speed), stamina: Number(stamina), rest: Number(rest), resting: false, remaining: Number(stamina), points: 0 };
    }
    for(let i = 0; i < 2503; i++) {
        race(racers);
    }
    console.log('Answer to Part 1: '+Object.values(racers).sort((a, b) => b.distance-a.distance)[0].distance);
    console.log('Answer to Part 2: '+Object.values(racers).sort((a, b) => b.points-a.points)[0].points);
}

function race(racers) {
    for(let name of Object.keys(racers)) {
        let racer = racers[name];
        if(!racer.resting)
            racer.distance += racer.speed;
        if(--racer.remaining == 0) {
            racer.resting = !racer.resting;
            racer.remaining = racer.resting ? racer.rest : racer.stamina;
        }
    }
    Object.values(racers).sort((a, b) => b.distance-a.distance)[0].points++;
}

function part2(contents, split) {

}

module.exports = { part1, part2 };