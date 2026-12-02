// main.js — boot, input, timer, and deterministic screenshot states (?shot=1..4).
import { makeBoard, adjacent, pathWord } from "./board.js";
import { newGame, judgeWord } from "./game.js";
import { el, drawBoard, header, howTo, endScreen } from "./render.js";
import { wordScore } from "./words.js";

const root = document.getElementById("app");
const params = new URLSearchParams(location.search);
const seed = parseInt(params.get("seed")||"7",10);
const shot = params.get("shot");
let state = newGame(seed);
let board = makeBoard(seed);
let path = [];
let typed = "";
let timer = null;

function commission(){ return state.commissions[state.round] || null; }
function currentWord(){ return typed || pathWord(board.cells, path); }

function render(){
  root.innerHTML = "";
  header(root, state);
  if(state.phase==="start"){
    howTo(root);
    const b = el("button","cta big","Start Forging"); b.addEventListener("click",startGame); root.appendChild(b);
    const wrap = el("div","boardwrap"); drawBoard(wrap, board.cells, [], ()=>{}); root.appendChild(wrap);
    return;
  }
  if(state.phase==="end"){ endScreen(root, state, ()=>{state=newGame(seed+1);board=makeBoard(seed+1);path=[];typed="";render();}); return; }
  const c = commission();
  const banner = el("div","banner","Commission "+(state.round+1)+"/5: "+(c?c.text:"—")); root.appendChild(banner);
  const wrap = el("div","boardwrap"); drawBoard(wrap, board.cells, path, pick); root.appendChild(wrap);
  const w = currentWord();
  const cur = el("div","current", w?("Forging: "+w+"  ("+(w?wordScore(w):0)+" pts)"):"Click tiles or type letters…");
  root.appendChild(cur);
  if(state.message) root.appendChild(el("div","msg "+(state.message.startsWith("+")?"good":"bad"), state.message));
  const row = el("div","row");
  const sub = el("button","cta","Forge Word (Enter)"); sub.addEventListener("click",submit);
  const clr = el("button","ghost","Clear"); clr.addEventListener("click",()=>{path=[];typed="";render();});
  row.append(sub, clr); root.appendChild(row);
}
function pick(i){
  if(state.phase!=="play")return;
  if(path.includes(i)){ state.message="Uses a tile twice"; render(); return; }
  if(path.length && !adjacent(path[path.length-1], i)){ state.message="Tiles must be adjacent"; render(); return; }
  path.push(i); typed=""; render();
}
function submit(){
  const w = currentWord();
  const r = judgeWord(w, commission());
  if(!r.ok){ state.message = r.reason; state.streak=0; document.body.classList.add("shake"); setTimeout(()=>document.body.classList.remove("shake"),300); render(); return; }
  const gain = r.gain * (1+state.streak);
  state.score += gain; state.lastGain = gain; state.streak++; state.done++;
  if(gain>state.bestScore){state.bestScore=gain;state.best=w;}
  state.message = "+"+gain+"  "+w+" forged! Streak x"+(1+state.streak);
  path=[]; typed=""; state.round++;
  if(state.round>=5){ state.phase="end"; clearInterval(timer); }
  else { board = makeBoard(seed+state.round*13); state.timeLeft=90; }
  render();
}
function startGame(){
  state.phase="play"; state.timeLeft=90; render();
  clearInterval(timer);
  timer = setInterval(()=>{ state.timeLeft--; if(state.timeLeft<=0){ state.round++; path=[]; typed=""; if(state.round>=5){state.phase="end";clearInterval(timer);} else {board=makeBoard(seed+state.round*13);state.timeLeft=90;state.message="Time up — new commission";} } render(); },1000);
}
document.addEventListener("keydown",e=>{
  if(state.phase!=="play")return;
  if(e.key==="Enter")submit();
  else if(e.key==="Backspace"){typed=typed.slice(0,-1);render();}
  else if(/^[a-zA-Z]$/.test(e.key)){typed+=e.key.toUpperCase();path=[];render();}
});

// Deterministic screenshot states (?shot=1..4)
if(shot==="1"){ state.phase="start"; render(); }
else if(shot==="2"){ state.phase="play"; state.timeLeft=64; path=[0,1,2,7]; state.message=""; render(); }
else if(shot==="3"){ state.phase="play"; state.score=186; state.streak=2; state.round=1; state.timeLeft=88; state.message="+64  QUARTZ forged! Streak x3"; board=makeBoard(seed+13); render(); }
else if(shot==="4"){ state.phase="end"; state.score=412; state.best="QUARTZ"; state.bestScore=96; state.done=5; render(); }
else render();
