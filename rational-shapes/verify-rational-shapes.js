'use strict';
const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
class Q{
 constructor(n,d=1n){n=BigInt(n);d=BigInt(d);if(d<0n){n=-n;d=-d;} if(d===0n)throw Error("zero denom");let g=gcd(n,d);this.n=n/g;this.d=d/g;}
 add(a){return new Q(this.n*a.d+a.n*this.d,this.d*a.d);}
 sub(a){return this.add(new Q(-a.n,a.d));}
 mul(a){return new Q(this.n*a.n,this.d*a.d);}
 div(a){return new Q(this.n*a.d,this.d*a.n);}
 cmp(a){return this.n*a.d-a.n*this.d;}
 pow(k){return new Q(this.n**BigInt(k),this.d**BigInt(k));}
 str(){return this.d===1n?String(this.n):this.n+"/"+this.d;}
}
const z=new Q(0),o=new Q(1);
function model(shapes){
 let L=Math.max(...shapes.flat()),N=2**L,init=N-1;
 let masks=shapes.map(a=>{let l=Math.max(...a);return a.filter(x=>x!==l).reduce((p,x)=>p+2**(l-x-1),0)});
 let trans=Array.from({length:N},(_,s)=>[0,1].filter(x=>x||masks.every(m=>(s&m)!==0)).map(x=>[x,(2*s+x)%N]));
 return {L,N,init,trans};
}
function periodic(initial,step,take){
 let contents=[], history=new Map(), v=initial;
 for(;;){
   let key=v.map(x=>x?.str?.()??x).join();
   if(history.has(key)){let i=history.get(key);return [contents.slice(0,i),contents.slice(i)];}
   history.set(key,contents.length);
   let nxt=step(v);
   contents.push(take(v,nxt));
   v=nxt;
 }
}
function series([p,c],q){
 let s=z,h=o;
 for(let x of p){s=s.add(h.mul(x));h=h.mul(q)}
 let t=z,k=o;
 for(let x of c){t=t.add(k.mul(x));k=k.mul(q)}
 return s.add(h.mul(t).div(o.sub(k)));
}
function finite(m,u){
 const {N,init,trans}=m;
 return periodic(Array(N).fill(0),(d)=>{
   const f=trans.map(a=>Math.min(...a.map(([x,t])=>x+d[t])));
   const k=f[init];
   const g=f.map(x=>x-k);
   Object.defineProperty(g,"shift",{value:k});
   return g;
 },(v,n)=>new Q(n.shift));
}
function evalPol(pol,r){
 return pol.map((_,s)=>{
   let seen=new Map(),w=[];
   for(;!seen.has(s);){seen.set(s,w.length);let [x,t]=pol[s];w.push(new Q(x));s=t;}
   let i=seen.get(s);return series([w.slice(0,i),w.slice(i)],r);
 });
}
function discounted(m,u,v){
 const {N,init,trans}=m, r=new Q(v,u), vi=new Q(1,v);
 let P=trans.map(a=>a.at(-1)), V=evalPol(P,r);
 while(true){
    let change=false;
    let R=P.slice();
    for(let j=0;j<N;j++){
      let [x,t]=P[j],cost=new Q(x).add(r.mul(V[t]));
      for(let [y,w] of trans[j]){
        let now=new Q(y).add(r.mul(V[w]));
        if(now.cmp(cost)<0n){R[j]=[y,w];cost=now;change=true;}
      }
    }
    if(!change)break;
    P=R;V=evalPol(P,r);
 }
 const AA=[], gg=[];
 for(let j=0;j<N;j++){
    let T=[];
    for(let [x,t]of trans[j]){
       let c=new Q(x).add(r.mul(V[t])).sub(V[j]);
       if(c.n===0n)T.push(t);else {if(c.n<0n)throw Error("policy suboptimal");gg.push(c);}
    }
    if(!T.length)throw Error("no optimal action");
    AA.push(T);
 }
 let gap=gg.reduce((a,b)=>a===null||b.cmp(a)<0n?b:a,null);
 let vv=Array(N).fill(z),power=o,pre=[];
 while(gap&&r.mul(power).div(o.sub(r)).cmp(gap)>=0n){
    pre.push(vv[init]);
    vv=trans.map(A=>A.map(([x,t])=>new Q(x).add(r.mul(vv[t]))).reduce((a,b)=>a.cmp(b)<=0n?a:b));
    power=power.mul(r);
 }
 let n0=pre.length;
 let res=vv.map((x,j)=>x.sub(V[j]).div(power));
 let p=periodic(res,a=>AA.map((T)=>T.map(t=>a[t]).reduce((x,y)=>x.cmp(y)<=0n?x:y)),a=>a[init]);
 if(v===1)return {W:V[init],V,n0,res:p,pre};
 const preW=pre.reduce((a,b,j)=>a.add(b.mul(vi.pow(j))),z);
 const constant=V[init].mul(vi.pow(n0)).div(o.sub(vi));
 const forward=series(p,vi.mul(r)).mul(vi.pow(n0)).mul(power);
 const discountedFromN0=constant.add(forward);
 // The sum starts at n=0, with V_0=0. Change v^{-n} to v^{-(n-1)}.
 return {W:new Q(v).mul(preW.add(discountedFromN0)),V,n0,res:p,pre};
}
function den(shapes,u,v){
 const m=model(shapes);let P=finite(m,u),U=new Q(u-1,u),t=new Q(1,u);
 let b=discounted(m,u,v);let C0=U.mul(series(P,t)), C1=U.mul(b.W);
 if(v>1)C1=C1.mul(new Q(v-1,v));
 return {finite:o.sub(C0).str(),natural:o.sub(C1).str(),numPrefix:P[0].map(a=>a.str()).join(""),numCycle:P[1].map(a=>a.str()).join(""),n0:b.n0,keyCycle:b.res[1].length};
}

 // Independent literal edge checks. No transition table used in brute().
function brute(E,n,u,v){
 let em=[];
 for(let e of E)for(let j=0;j+Math.max(...e)<n;j++)
   em.push(e.reduce((p,k)=>p+(1<<(k+j)),0));
 let ww=Array.from({length:n},(_,i)=>BigInt(v)**BigInt(i)*BigInt(u)**BigInt(n-1-i));
 let b=null, k=n+1;
 for(let m=0;m<2**n;m++){
   if(em.some(e=>(e&m)===0))continue;
   let t=0n,c=0;
   for(let i=0;i<n;i++)if((m>>i)&1){t+=ww[i];c++}
   if(b===null||t<b)b=t;
   if(c<k)k=c;
 }
 return [k,n===0?z:new Q(b,BigInt(u)**BigInt(n-1))];
}
function term([p,c],n){return n<p.length?p[n]:c[(n-p.length)%c.length];}
const trial=[
 [[[0,1,3]],2,1,"57/62","28/31"],
 [[[0,1,3]],3,2,"353/363","117/121"],
 [[[0,1,3]],5,3,"3879/3905","775/781"],
 [[[0,1,3]],5,4,"3879/3905","198457/199936"],
 [[[0,1,3]],7,6,"19557/19607","3620353/3630096"],
 [[[0,1,2]],5,4,"30/31","30/31"],
 [[[0,1,4,5]],5,4,"3755/3756","3755/3756"],
 [[[0,1,2],[0,2,4]],3,2,"12/13","12/13"]
];
for(let [E,u,v,a,b] of trial){
 let M=model(E), P=finite(M,u), D=discounted(M,u,v), c=0;
 let r=den(E,u,v);
 if(r.finite!==a||r.natural!==b)throw Error("density mismatch");
 for(let n=0;n<=14;n++){
   let [best,weighted]=brute(E,n,u,v);
   if(n)c+=Number(term(P,n-1).n);
   let w=n<D.n0?D.pre[n]:D.V[M.init].add(new Q(v,u).pow(n).mul(term(D.res,n-D.n0)));
   if(c!==best||w.cmp(weighted)!==0n)throw Error("independent literal prefix check failed");
 }
 console.log(JSON.stringify({shapes:E,u,v,...r}));
}
