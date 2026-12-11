import * as fs from 'fs';
const id = fs.readdirSync('/input')[0];
const s = fs.readFileSync('/input/' + id, 'utf8');
const lines = s.split('\n');
const T = parseInt(lines[0]);
let o = '';
for (let i = 1; i <= T; i++) {
  const l = lines[i];
  let j = 0;
  while (j < l.length) {
    let k = j;
    while (k < l.length && l[k] === l[j]) k++;
    o += (k - j) + l[j];
    j = k;
  }
  o += '\n';
}
fs.writeFileSync('/output/' + id.replace('.in', '.out'), o);
