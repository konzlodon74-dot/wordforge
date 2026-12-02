// render.js — DOM drawing for Wordforge screens.
import { LETTER_VALUES } from "./words.js";
import { grade } from "./game.js";
export function el(tag, cls, text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e;}
export function drawBoard(root, cells, path, onPick){
  const grid = el("div","grid");
  cells.forEach((ch,i)=>{
    const t = el("button","tile"+(path.includes(i)?" on":""));
    t.innerHTML = "<b>"+ch+"</b><small>"+(LETTER_VALUES[ch]||1)+"</small>";
    t.addEventListener("click",()=>onPick(i));
    grid.appendChild(t);
  });
  root.appendChild(grid);
}
export function header(root, state){
  const h = el("div","top");
  h.appendChild(el("span","logo","⚒ WORDFORGE"));
  h.appendChild(el("span","pill","Score "+state.score));
  h.appendChild(el("span","pill","Streak x"+(1+state.streak)));
  h.appendChild(el("span","pill","⏱ "+state.timeLeft+"s"));
  root.appendChild(h);
}
export function howTo(root){
  const p = el("div","panel how");
  p.innerHTML = "<h2>How to play</h2><p><b>The twist:</b> you don't guess a hidden word — you <b>forge</b> words to order!</p><ul><li>Each round gives a <b>commission</b> (e.g. “contain QU”, “7 letters”, “ends in -ING”).</li><li>Click adjacent tiles (diagonals count), each tile once per word — or type letters and press Enter.</li><li>Submit before the 90s timer runs out. Score = letter values × length bonus × streak.</li><li>Invalid words shake with a reason. Complete 5 commissions to earn your smith grade.</li></ul>";
  root.appendChild(p);
}
export function endScreen(root, state, onAgain){
  const p = el("div","panel end");
  p.innerHTML = "<h2>Forge complete!</h2><p class='grade'>"+grade(state.score)+"</p><p>Total score: <b>"+state.score+"</b></p><p>Best word: <b>"+(state.best||"—")+"</b> ("+state.bestScore+")</p><p>Commissions completed: "+state.done+" / 5</p>";
  const b = el("button","cta","Play Again"); b.addEventListener("click",onAgain); p.appendChild(b);
  root.appendChild(p);
}
