// Print chosen columns of the census tables (usage: show.mjs file prefix lenText lenProposal)
import fs from 'node:fs';
const [, , file, pre, a = 170, b = 260] = process.argv;
const head = new RegExp('^\\**(' + pre + ')-?\\d');
for (const l of fs.readFileSync(file, 'utf8').split('\n')) {
  const c = l.split(/(?<!\\)\|/).map((x) => x.trim());
  if (c.length >= 10 && head.test(c[1])) {
    console.log([c[1], c[2].slice(0, 60), c[3].slice(0, +a), c.slice(9, -1).join(" ").slice(0, +b)].join(' ◆ '));
  }
}
