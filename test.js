const fs = require('fs');
const css = fs.readFileSync('style.css', 'utf8');
let depth = 0;
const lines = css.split('\n');
for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    for (let j = 0; j < line.length; j++) {
        if (line[j] === '{') depth++;
        if (line[j] === '}') depth--;
        if (depth < 0) {
            console.log('Extra } at line', i + 1);
            depth = 0;
        }
    }
}
console.log('Final depth:', depth);
if (depth > 0) {
    console.log('Missing } somewhere!');
}
