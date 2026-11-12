#!/usr/bin/env node
// Exercise the startup query and first hardware values on each connection.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const values = new Map(), pickup = new Map(), queries = [];
const key = (g, k) => `${g}:${k}`;
const engine = {
    getValue(g, k) { return values.get(key(g, k)) || 0; },
    setValue(g, k, v) {
        // Model pickup blocking a value far from the existing software state.
        if (pickup.get(key(g, k)) && Math.abs(this.getValue(g, k) - v) > 0.1) return;
        values.set(key(g, k), v);
    },
    setParameter(g, k, v) { this.setValue(g, k, v); },
    softTakeover(g, k, enabled) { pickup.set(key(g, k), enabled); },
    softTakeoverIgnoreNextValue() {}, makeConnection() {},
    beginTimer() { return 1; }, stopTimer() {},
};
const midi = {sendShortMsg() {}, sendSysexMsg(message) { queries.push([...message]); }};
const context = vm.createContext({engine, midi, script: {}});
vm.runInContext(fs.readFileSync(path.join(__dirname,
    '../controllers/Pioneer_DDJ_FLX4_RX3/Pioneer-DDJ-FLX4-script.js'), 'utf8'), context);
const m = context.PioneerDDJFLX4;
const unit = '[EffectRack1_EffectUnit1]';
for (let connection = 0; connection < 2; ++connection) {
    values.set(key('[Channel1]', 'rate'), -0.8);
    values.set(key('[Channel2]', 'rate'), 0.8);
    values.set(key(unit, 'mix'), 0.9);
    m.init();
    assert.deepEqual(queries.at(-1), [0xF0, 0, 0x40, 5, 0, 0, 4, 5, 0, 0x50, 2, 0xF7]);
    m.tempoSliderLSB(0, 0x20, 127, 0xB0, '[Channel1]');
    assert.equal(engine.getValue('[Channel1]', 'rate'), -0.8, 'orphan LSB must not set tempo');
    for (const [group, msb] of [['[Channel1]', 16], ['[Channel2]', 112]]) {
        m.tempoSliderMSB(0, 0, msb, 0xB0, group);
        m.tempoSliderLSB(0, 0x20, 0, 0xB0, group);
        assert.equal(engine.getValue(group, 'rate'), 1 - msb / 64);
        assert.equal(pickup.get(key(group, 'rate')), true);
    }
    m.beatFxLevelDepthRotate(4, 2, 0);
    assert.equal(engine.getValue(unit, 'mix'), 0);
    assert.equal(pickup.get(key(unit, 'mix')), true);
}
console.log('DDJ-FLX4 initial hardware sync and reconnect: OK');
