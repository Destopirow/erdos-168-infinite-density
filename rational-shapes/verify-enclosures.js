"use strict";
const assert = require("node:assert/strict");

const gcd = (a,b) => b ? gcd(b,a%b) : (a<0n?-a:a);
function frac(x,y=1n) {
  const g=gcd(x,y); return [x/g,y/g];
}
function add([a,b],[c,d]) {return frac(a*d+b*c,b*d);}
function mul([a,b],[c,d]) {return frac(a*c,b*d);}
function le([a,b],[c,d]) {return a*d<=c*b;}
function parse(s) {return s.split("/").map(BigInt);}
function pow(a,n) {return a**BigInt(n);}

// Forward dynamic programming with literal shape coordinates and integer-scaled costs.
// This does not use stationary policies, rescaling of Bellman errors, or a period.
function horizons(shapes,u,v,H) {
  const L=Math.max(...shapes.flat()), init="1".repeat(L);
  let d = new Map([[init,[0,0n]]]);
  const bounds=[[0,[0n,1n]]];
  for(let n=0;n<H;n++){
    const d1 = new Map();
    for(const [s,[a,b]] of d){
      for(let x=0;x<=1;x++){
        const t=s+x;
        if(shapes.some(E=>E.every(j=>t[L-Math.max(...E)+j]==="0")))continue;
        const p=t.slice(1), A=a+x, B=b*u+BigInt(x)*pow(v,n);
        const old=d1.get(p);
        d1.set(p,old?[Math.min(old[0],A),old[1]<B?old[1]:B]:[A,B]);
      }
    }
    d=d1;
    const all=[...d.values()];
    bounds.push([Math.min(...all.map(x=>x[0])),frac(all.map(x=>x[1]).reduce((x,y)=>x<y?x:y),pow(u,n))]);
  }
  return bounds;
}
const rows=[
 [[[0,1,3]],2,1,"57/62","28/31"],
 [[[0,1,3]],3,2,"353/363","117/121"],
 [[[0,1,3]],5,3,"3879/3905","775/781"],
 [[[0,1,3]],5,4,"3879/3905","198457/199936"],
 [[[0,1,3]],7,6,"19557/19607","3620353/3630096"],
 [[[0,1,2]],5,4,"30/31","30/31"],
 [[[0,1,4,5]],5,4,"3755/3756","3755/3756"],
 [[[0,1,2],[0,2,4]],3,2,"12/13","12/13"]
];
function comp([n,d]) {return frac(d-n,d);}
const H=60;
for (const [shapes,uu,vv,upper,natural] of rows){
  const u=BigInt(uu),v=BigInt(vv), a=frac(u-1n,u);
  const h=horizons(shapes,u,v,H);
  let f=[0n,1n], w=[0n,1n];
  for(let i=0;i<H;i++){
    f=add(f,frac(BigInt(h[i+1][0]-h[i][0]),pow(u,i)));
    w=add(w,mul(h[i+1][1],frac(1n,pow(v,i))));
  }
  f=mul(a,f);
  const fPlus=add(f,frac(1n,pow(u,H)));
  const k=v===1n?a:mul(a,frac(v-1n,v));
  const c=v===1n?mul(k,h[H][1]):mul(k,w);
  const tail=v===1n?frac(1n,pow(u,H)):mul(k,frac(u*v,(u-v)*(v-1n)*pow(v,H)));
  const exactUpper=comp(parse(upper)),exactNatural=comp(parse(natural));
  assert(le(f,exactUpper)&&le(exactUpper,fPlus),"ordinary upper rational outside exact enclosure");
  assert(le(c,exactNatural)&&le(exactNatural,add(c,tail)),"optimal natural rational outside exact enclosure");
  console.log(JSON.stringify({shapes,u:uu,v:vv,finite:upper,natural,horizon:H,verified:true}));
}
