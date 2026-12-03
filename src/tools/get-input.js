let axios = require('axios');
const fs = require('fs');
const props = require('./../../data/props.json');

if (require.main === module) {
    let args = process.argv.slice(2).map(Number);
    downloadInput(args[0], args[1], props.session);
}

async function downloadInput(year, day, session) {

    let url = `https://adventofcode.com/${year}/day/${day}/input`;
    let options = {
        url,
        method: 'GET',
        headers: {
            Cookie: 'session=' + session
        },
        // keep the raw text; otherwise axios parses JSON/numeric inputs
        transformResponse: data => data
    }

    let result = await axios.request(options);
    let dir = `./inputs/${year}`;
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir);
    }
    fs.writeFileSync(`./inputs/${year}/${day}.txt`, result.data);
    return;

}

module.exports = downloadInput;