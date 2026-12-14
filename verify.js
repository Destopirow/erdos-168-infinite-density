"use strict";

/*
 * Exact arithmetic smoke checks accompanying the paper.
 * General claims are proved in the paper, not by this finite replay.
 * Run: node verify.js
 */
const assert = require("node:assert/strict");

function val(x, b) {
  let e = 0;
  while (x % b === 0) { x /= b; ++e; }
  return e;
}
function gcd(a, b) { return b ? gcd(b, a % b) : a; }

// Dual load at m in units of 1/(ell*m), without boundary truncation.
let loadsChecked = 0;
for (let ell = 3; ell <= 39; ++ell) {
  for (let k = 2; k < ell; ++k) {
    if (gcd(ell, k) !== 1) continue;
    for (let m = 1; m <= 600; ++m) {
      let load = 0;
      for (const d of [1, k, ell]) {
        if (m % d === 0 && val(m / d, ell) % 2 === 0) load += d;
      }
      const e = val(m, ell);
      assert(load <= ell);
      if (e % 2 === 1) assert.equal(load, ell);
      else assert.equal(load, 1 + (m % k === 0 ? k : 0));
      assert.notEqual(e % 2, val(ell * m, ell) % 2);
      ++loadsChecked;
    }
  }
}

// Verify the exact rotation identity in Z[omega], omega^2+omega+1=0.
const roots = [[1,0],[0,1],[-1,-1]];
function mod3(x) { return (x % 3 + 3) % 3; }
function sum([a,b],[c,d]) { return [a+c,b+d]; }
function sub([a,b],[c,d]) { return [a-c,b-d]; }
function mul([a,b],[c,d]) { return [a*c-b*d,a*d+b*c-b*d]; }
const omega = [0,1];
const rowCaps = [];
let t = 1n, geom = [0,0], rotation = [0,0];
for (let B = 0; B <= 500; ++B) {
  rowCaps.push(t.toString(2).length - 1); // floor(log_2(3^B)), exactly
  t *= 3n;
  const counts = [0,0,0];
  for (let k = 0; k <= B; ++k) {
    for (let j = 0; j < 3; ++j) {
      counts[mod3(j + 2*(B-k))] += Math.floor((rowCaps[k] + 3 - j)/3);
    }
  }
  const phase = mod3(2*B);
  geom = sum(geom, roots[mod3(-2*B)]);
  rotation = sum(rotation, roots[mod3(rowCaps[B]-2*B)]);
  const left = mul([1,-1], [counts[0]-counts[2], counts[1]-counts[2]]);
  const right = mul(roots[phase], sub(geom, mul(omega, rotation)));
  assert(left[0] === right[0] && left[1] === right[1], "rotation identity at B=" + B);
}
console.log("verified dual loads:", loadsChecked);
console.log("verified exact rotation identities: 501");
