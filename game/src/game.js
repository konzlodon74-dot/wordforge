// game.js — commissions, scoring, and game state.
import { isWord, wordScore } from "./words.js";
export const COMMISSIONS = [
  {id:"qu", text:"Forge a word containing QU", check:w=>w.includes("QU")},
  {id:"long7", text:"Forge a 7-letter word", check:w=>w.length>=7},
  {id:"norep", text:"Forge a word with no repeated letters", check:w=>new Set(w).size===w.length},
  {id:"ing", text:"Forge a word ending in -ING", check:w=>w.endsWith("ING")},
  {id:"rare", text:"Forge a word worth 15+ letter points", check:w=>wordScore(w)>=15},
];
export function newGame(seed){
  return {seed, round:0, score:0, streak:0, best:"", bestScore:0, done:0, commissions:COMMISSIONS.slice(), timeLeft:90, phase:"start", message:"", lastGain:0};
}
export function grade(score){
  if(score>=400)return"Master Smith"; if(score>=260)return"Journeyman"; if(score>=140)return"Smith"; if(score>=60)return"Apprentice"; return"Novice";
}
export function judgeWord(word, commission){
  const w = word.toUpperCase();
  if(w.length<3) return {ok:false, reason:"Too short — forge at least 3 letters"};
  if(!isWord(w)) return {ok:false, reason:"Not in word list"};
  if(commission && !commission.check(w)) return {ok:false, reason:"Commission not met: "+commission.text};
  const base = wordScore(w);
  const lenBonus = w.length>=7?3:w.length>=5?2:1;
  return {ok:true, base, lenBonus, gain:base*lenBonus};
}
