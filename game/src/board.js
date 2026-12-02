// board.js — 5x5 letter grid generation and path rules.
import { SEED_WORDS } from "./words.js";
const FREQ = "EEEEEEEEAAAAAIIIIOOOONNNNRRRRTTTTLLLLSSSSUUUUDDDDGGGBBCCMMPPFFHHVVWWYYKJXQZ";
export function mulberry(seed){let a=seed>>>0;return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
export function makeBoard(seed){
  const rnd = mulberry(seed||1);
  const cells = Array.from({length:25},()=>FREQ[Math.floor(rnd()*FREQ.length)]);
  // Plant a seed word along a snake path so at least one long solution exists.
  const seedWord = SEED_WORDS[Math.floor(rnd()*SEED_WORDS.length)];
  let r = Math.floor(rnd()*5), c = Math.floor(rnd()*5);
  const used = new Set();
  for(const ch of seedWord){
    cells[r*5+c] = ch; used.add(r*5+c);
    const opts=[];
    for(let dr=-1;dr<=1;dr++)for(let dc=-1;dc<=1;dc++){if(!dr&&!dc)continue;const nr=r+dr,nc=c+dc;if(nr>=0&&nr<5&&nc>=0&&nc<5&&!used.has(nr*5+nc))opts.push([nr,nc]);}
    if(!opts.length)break;
    [r,c] = opts[Math.floor(rnd()*opts.length)];
  }
  return {cells, seedWord};
}
export function adjacent(a,b){const ar=Math.floor(a/5),ac=a%5,br=Math.floor(b/5),bc=b%5;return Math.abs(ar-br)<=1&&Math.abs(ac-bc)<=1&&a!==b;}
export function pathWord(cells,path){return path.map(i=>cells[i]).join("");}
