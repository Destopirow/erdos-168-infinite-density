"use strict";
const assert = require("node:assert/strict");
let totalPrefixes=0, totalWords=0;
for (let d=0; d<=13; ++d) {
  const points=Array.from({length:d+1},(_,i)=>3n**BigInt(i)*2n**BigInt(d-i));
  const edges=[];
  // These tests use the original multiplicative equations, not the boundary-window rule.
  for(let i=0;i<=d;i++)for(let j=i+1;j<=d;j++){
    if(3n*points[i]===2n*points[j] && points[i]%2n===0n ||
       18n*points[i]===8n*points[j] && points[i]%8n===0n) edges.push((1<<i)|(1<<j));
  }
  const greedy=points.reduce((m,_,i)=>m+(i%3===0||(i===d&&i%3===2)?1<<i:0),0);
  assert(edges.every(e=>(e&greedy)!==e));
  const weights=points.map((_,i)=>2n**BigInt(i)*3n**BigInt(d-i));
  for(let n=0;n<=d+1;n++){
    const limit=1<<n,cand=greedy&(limit-1);
    let bestSize=-1,bestWeight=-1n;
    function get(mask){
      let c=0,w=0n;
      for(let bit=0;bit<n;bit++)if((1<<bit)&mask){c++;w+=weights[bit];}
      return [c,w];
    }
    for(let m=0;m<limit;m++){
      totalWords++;
      if(edges.some(e=>(e&m)===e))continue;
      const [c,w]=get(m);
      if(c>bestSize)bestSize=c;
      if(w>bestWeight)bestWeight=w;
    }
    const [c,w]=get(cand);
    assert.equal(c,bestSize,`cardinality at layer ${d}, length ${n}`);
    assert.equal(w,bestWeight,`weight at layer ${d}, length ${n}`);
    totalPrefixes++;
  }
}
console.log("scaled example:", totalPrefixes,"prefixes;",totalWords,"candidate words checked");
