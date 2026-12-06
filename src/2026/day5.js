function part1(contents, _) {
    let buttons = contents.trim().split(' ');
    let set = new Set();

    function pressButtons(buttons, pressed=[]) {
        if(pressed.length > 0) set.add(Number(applyPressed(pressed)));

        if(pressed.length == 3) return;

        for(let button of buttons)
            pressButtons(buttons, [...pressed, button]);
    }

    pressButtons(buttons);

    console.log('Answer to Part 1:', [...set].reduce((a, b) => a+b));
}

function applyPressed(pressed, part2=false, value='0') {
    for(let button of pressed) {
        let match;
        if((match = button.match(/\[(\d+)\]/))) {
            let newVal = value;
            if(newVal == '0') newVal = match[1];
            else newVal += match[1];
            if(!part2 || newVal.length <= 4) value = newVal; 
        } else if((match = button.match(/\[(\*|\/)(\d+)\]/))) {
            let newVal = Number(value);
            newVal = match[1] == '/' ? Math.floor(newVal / Number(match[2])) : newVal * Number(match[2]);
            if(!part2 || newVal.toString().length <= 4) value = newVal.toString();
        } else if((match = button.match(/\[(\d)->(\d)\]/))) {
            let newVal = '';
            for(let c of value) {
                if(c == match[1]) newVal += match[2];
                else newVal += c;
            }
            value = newVal;
        } else if(button == '[oct]') {
            let newVal = Number(value).toString(8);
            if(!part2 || newVal.length <= 4) value = newVal.toString();
        } else if(button == '[bksp]') {
            value = value.slice(0, -1);
        }
    }
    return value;
}

function part2(contents, _) {
    let buttons = contents.trim().split(' ');

    let seen = new Set();
    seen.add('0');

    let toCheck = ['0'];

    while(toCheck.length > 0) {
        let value = toCheck.pop();

        for(let button of buttons) {
            let newValue = applyPressed([button], true, value);

            if(seen.has(newValue)) continue;

            seen.add(newValue);
            toCheck.push(newValue);
        }
    }

    let numbers = new Set();
    for(let value of seen)
        numbers.add(Number(value));

    let total = 0;
    for(let number of numbers)
        total += number;

    console.log('Answer to Part 2:', total);
}

module.exports = { part1, part2 };