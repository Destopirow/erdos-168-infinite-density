'use strict';
// Exact arithmetic replay for the two-scale Erdos #168 bound.
const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
class Q {
  constructor(n,d=1n){n=BigInt(n);d=BigInt(d);if(d<=0n)throw Error("denominator");
    let g=gcd(n,d);this.n=n/g;this.d=d/g;}
  add(x){return new Q(this.n*x.d+x.n*this.d,this.d*x.d);}
  sub(x){return this.add(new Q(-x.n,x.d));}
  mul(x){return new Q(this.n*x.n,this.d*x.d);}
  str(){return this.n+"/"+this.d;}
  less(x){return this.n*x.d<x.n*this.d;}
}
function smooth(T) {
  const P=[];
  for(let b=0,y=1;y<=T;b++,y*=3)for(let a=0,x=y;x<=T;a++,x*=2)P.push({a,b,x});
  P.sort((x,y)=>x.x-y.x);return P;
}
const pop=new Uint8Array(1<<13);
for(let m=1;m<pop.length;m++)pop[m]=pop[m>>1]+(m&1);
// Returns pair [minimum cover count, minimum smaller-prefix count subject
// to the first minimum]. Encode a pair by large-base lexicographic cost.
function pair(P,t,y) {
  let w=[],early=[],N=0;
  for(let {a,b,x} of P) {
    if(x>t)break;
    N++;w[b]=Math.max(w[b]??0,a+1);
    if(x<=y)early[b]=(early[b]??0)|(1<<a);
  }
  const B=N+1;
  let next=new Int32Array(1);
  for(let b=w.length-1;b>=0;b--){
    const z=next.length,lim=1<<w[b];
    if(z>lim/2||lim>pop.length)throw Error("row width");
    // Superset minimization: any next row covering the required positions.
    for(let bit=1;bit<z;bit*=2)for(let m=0;m<z;m++)
      if(!(m&bit)&&next[m|bit]<next[m])next[m]=next[m|bit];
    const current=new Int32Array(lim),emask=early[b]??0;
    for(let m=0;m<lim;m++){
      const req=(~m & ~(m>>1))&(z-1);
      current[m]=B*pop[m]+pop[m&emask]+next[req];
    }
    next=current;
  }
  let best=Math.min(...next);
  return [Math.floor(best/B),best%B];
}
const S=smooth(4096);let rho=new Q(1),loss=new Q(0),f=0;let rows=[];
for(let i=0;i<S.length;i++){
  let a=S[i].x;
  let [g,h]=pair(S,a,0);
  if(h||!(g===f||g===f+1))throw Error("minimum cover recurrence");
  if(g>f)rho=rho.sub(new Q(1,3*a));
  f=g;
  if(i+1===S.length||S[i+1].x>1024)continue;
  let b=S[i+1].x;
  let [gg,lex]=pair(S,a,Math.floor(a/3));
  if(gg!==g)throw Error("lex changed primary optimum");
  let h0=pair(S,Math.floor(a/3),0)[0];
  let d=lex-h0;
  if(d<0||d>2)throw Error("loss out of range for reported cutoff");
  if(d){loss=loss.add(new Q(d).mul(new Q(1,a).sub(new Q(1,b))));rows.push([a,b,d]);}
}
if(rho.str()!=="336479/419904"||loss.str()!=="75683/746496")
  throw Error("wrong exact certificate");
const bound=rho.sub(loss);
if(!bound.less(new Q(7,10)))throw Error("strict comparison failed");
console.log(JSON.stringify({cutoffRho:4096,cutoffLoss:1024,rhoUpper:rho.str(),
  lossLower:loss.str(),combined:bound.str(),cells:rows,grid:S.length}));
