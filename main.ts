import fs from 'fs'
const i = process.env.MAKEFUN_INPUT_DIR || '/input'
const o = process.env.MAKEFUN_OUTPUT_DIR || '/output'
const n = fs.readdirSync(i)[0]
let t = fs.readFileSync(i + '/' + n, 'utf8')
if (/[^\n]$/.test(t)) t += '\n'
fs.writeFileSync(o + '/' + n.slice(0, -3) + '.out', t.split('\n').map(l => [...l].reverse().join('')).join('\n'))
