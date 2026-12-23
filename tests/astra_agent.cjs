// Run with node tests/astra_agent.cjs
const assert = require('node:assert/strict');
global.window = {};
global.acorn = require('../astra/vendor/acorn.js');
require('../astra/pop/agent.js');
const { prepare, demo } = window.MotionAgent;
const prepareShot = code => prepare({scene:'agent', seconds:3, shots:[{caption:'tes',code}]}).shots[0];
const draw = "circle(x,250,10,'#ffeecc');";
const shot = prepareShot('const x=100+200*u;'+draw);
const positions = [];
for (const u of [0,0.5,1]) shot.run({circle:x=>positions.push(x)},u,3*u);
assert.deepEqual(positions,[100,200,300]);
assert.equal(demo.shots.length,3);
for (const unsafe of ['fetch("x");','window.alert(1);','while(true){}','push(0,0);','pop();','const y=document.cookie;', 'constructor();']) {
  assert.throws(()=>prepareShot('const x=t;'+draw+unsafe));
}
assert.throws(()=>prepareShot('const x=42;'+draw));
