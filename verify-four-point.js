"use strict";
const assert=require("node:assert/strict");
function gcd(a,b){return b?gcd(b,a%b):a;}
function frac(n,d=1n){const g=gcd(n,d);return [n/g,d/g];}
function plus([a,b],[c,d]){return frac(a*d+b*c,b*d);}
function le([a,b],[c,d]){return a*d<=b*c;}
const cover=(a,b,c,useInterior)=>
  !useInterior ? c===1 : (c===0 ? a===1&&b===1 : a===0&&b===0);
let loads=0, triples=0, valuations=0;
for(let p=2n;p<=70n;p++)for(let q=p+1n;q<=75n;q++){
  const [n,d]=p*p<=q*(p-1n)?[1n,1n]:frac(q*(p-1n),p*p);
  const a=frac(n*p,d*q),b=frac((d-n)*q,d*p);
  assert(le(plus(a,b),[1n,1n]));
  assert(le(plus(a,[1n,p]),[1n,1n]));
  assert(le(plus(b,[1n,q]),[1n,1n]));
  loads++;
}
for(let p=2n;p<=11n;p++)for(let q=p+1n;q<=14n;q++)for(let ell=q+1n;ell<=18n;ell++){
  if(gcd(p,q)!==1n||gcd(p,ell)!==1n||gcd(q,ell)!==1n)continue;
  const delta=1n+p+q-ell, d=(p+1n)*(q+1n)*(ell+1n);
  const inc=delta>0n;
  let weight=0n;
  for(let a=0;a<=1;a++)for(let b=0;b<=1;b++)for(let c=0;c<=1;c++){
    // Every possible valuation-parity state of a forbidden edge.
    assert([cover(a,b,c,inc),cover(1-a,b,c,inc),cover(a,1-b,c,inc),cover(a,b,1-c,inc)].some(Boolean));
    if(cover(a,b,c,inc)) weight+=(a?1n:p)*(b?1n:q)*(c?1n:ell);
    valuations++;
  }
  const predicted=ell*(p+1n)*(q+1n)+(inc?delta:0n);
  assert.equal(d-weight,predicted);
  if(p===2n&&q===3n&&ell===5n)assert.deepEqual(frac(predicted,d),[61n,72n]);
  triples++;
}
// Brute force 65536 two-layer even-block choices in three small instances.
// The weight normalized by p^3*q^3 is integer, so no rounding is used.
const finite=[];
for(const [p,q,ell] of [[2n,3n,5n],[3n,4n,5n],[4n,5n,7n]]){
  const w=Array.from({length:16},(_,i)=>p**BigInt(3-(i%4))*q**BigInt(3-(i>>2)));
  const W=Array(1<<16).fill(0n), forbiddenLeft=0x1111;
  let max=0n, which=0;
  for(let m=1;m<W.length;m++){const bit=m&-m;W[m]=W[m^bit]+w[31-Math.clz32(bit)];}
  for(let m=0;m<W.length;m++){
     const hit=m|((m&~forbiddenLeft)>>1)|(m>>4), profit=W[hit]-ell*W[m];
     if(profit>max){max=profit;which=m;}
  }
  const evenEvenOriginal=0xa0a0;
  const hit=evenEvenOriginal|((evenEvenOriginal&~forbiddenLeft)>>1)|(evenEvenOriginal>>4);
  assert.equal(max,W[hit]-ell*W[evenEvenOriginal]);
  finite.push({p:String(p),q:String(q),ell:String(ell),profit:String(max),mask:which});
}
console.log(JSON.stringify({chargePairs:loads,coprimeTriples:triples,valuationStates:valuations,explicitFiniteOptions:3*65536,twoThreeFive:"61/72",finite}));
