const path = require('path');
const fs = require('fs');

const src = path.resolve(__dirname);
const target = path.resolve(__dirname, './.output');

/**
 * package.json
 */

let f = 'package.json';

fs.readFile(path.resolve(src, './', f), 'binary', (err, data) => {
  const json = JSON.parse(data);

  const o = {
    name: json.name,
    scripts: {
      serve: 'npx dotenv run -- node server/index.mjs'
    },
    dependencies: {
      dotenv: json.dependencies.dotenv
    }
  }

  fs.writeFileSync(path.resolve(target, './' + f), JSON.stringify(o, null, 2));
});

/* ============================= */

const files = ['Dockerfile', '.env'];

for (const f of files) {
  fs.readFile(path.resolve(src, './' + f), 'binary', (err, data) => {
    fs.writeFileSync(path.resolve(target, './' + f), data);
  });
}

