"use strict";
// Independent row-mask verifier. The first 3-smooth jump values and each 1/3 secondary
// cost are obtained by direct subset-min transforms, using no upstream cover formula.
function gcd(a,b){return b?gcd(b,a%b):a<0n?-a:a;}
function R(a,b=1n){a=BigInt(a);b=BigInt(b);const d=gcd(a,b);return [a/d,b/d];}
function add([a,b],[c,d]){return R(a*d+b*c,b*d);}
function sub([a,b],[c,d]){return add([a,b],[-c,d]);}
function mul([a,b],[c,d]){return R(a*c,b*d);}
function out([a,b]){return a+"/"+b;}
const smooth=(N)=>{const s=[];for(let x=1;x<=N;x*=2)for(let y=x;y<=N;y*=3)s.push(y);return s.sort((a,b)=>a-b);};
function rows(T){const a=[];for(let pow3=1;pow3<=T;pow3*=3){let m=0;for(let j=pow3;j<=T;j*=2)m++;a.push(m);}return a;}
const pop=Array.from({length:1<<17},(_,m)=>m.toString(2).replace(/0/g,"").length);
function lexCover(T){
 const f=rows(T), sub=rows(Math.floor(T/3)), B=1+f.reduce((a,b)=>a+b,0);
 let next=[0];
 for(let b=f.length-1;b>=0;b--){
   const k=f[b+1]??0, L=(1<<k)-1, n=f[b], old=next.slice(), small=(1<<(sub[b]??0))-1;
   for(let j=0;j<k;j++)for(let a=0;a<=L;a++)if(!(a&(1<<j)))old[a]=Math.min(old[a],old[a|(1<<j)]);
   next=Array.from({length:1<<n},(_,m)=>B*pop[m]+pop[m&small]+old[L&~(m|(m>>1))]);
 }
 const best=next.reduce((a,b)=>Math.min(a,b),Infinity);
 return [Math.floor(best/B),best%B];
}
const S=smooth(32768), lex=new Map(S.map(t=>[t,lexCover(t)]));
let A=[0n,1n], delta=[0n,1n], last=0,V=[];
for(let i=0;i<S.length;i++){
 const t=S[i], t2=S[i+1], [all,small]=lex.get(t);
 A=add(A,R(all-last,t));last=all;
 if(t2<=32768){
   const base=lexCover(Math.floor(t/3))[0], x=small-base;
   if(x<0||x>2)throw Error("forced deficit outside 0..2");
   if(x) V.push([t,t2,x]);
   delta=add(delta,mul(R(x),sub(R(1,t),R(1,t2))));
 }
}
const upper=sub(R(1),mul(R(1,3),A));
const interval=sub(upper,delta);
if(10n*interval[0]>=7n*interval[1])throw Error("not below 7/10");
if(out(upper)!=="3587759/4478976"||out(delta)!=="65751625/644972544"||out(interval)!=="450885671/644972544")throw Error("unexpected exact values");
console.log(JSON.stringify({rhoUpper:out(upper),deltaLower:out(delta),bound:out(interval),positiveIntervals:V.length}));
