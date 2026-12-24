import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {runInNewContext} from "node:vm";
import test from "node:test";
const window={};
runInNewContext(readFileSync(new URL("../method.js",import.meta.url),"utf8"),{window});
const topic=(subject,name)=>({name,topic:{def:{subject}}});

test("Method allocates every minute across all five tasks",()=>{
  for(const rating of ["","red","amber","green"]){
    for(let n=5;n<=180;n++){
      const tasks=window.methodGuide(topic("Physics","Wave speed"),n,rating);
      assert.equal(tasks.length,5);
      assert.equal(tasks.reduce((a,t)=>a+t.min,0),n);
      assert.ok(tasks.every(t=>t.min>0 && t.hint && t.task && !t.task.includes("undefined")));
    }
  }
});
test("Method uses specific examples and adapts practice time",()=>{
  const s=topic("Biology","Osmosis in plants");
  const weak=window.methodGuide(s,30,"red");
  const strong=window.methodGuide(s,30,"green");
  assert.match(weak[2].task,/potato/);
  assert.ok(strong[2].min>weak[2].min);
  assert.ok(strong[1].min<weak[1].min);
});
