#!/usr/bin/env node
// Exercise the startup query and first hardware values on each connection.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const values = new Map(), pickup = new Map(), queries = [], nativeRoutes = [];
const key = (g, k) => `${g}:${k}`;
const engine = {
    getValue(g, k) { return values.get(key(g, k)) || 0; },
    setValue(g, k, v) {
        // Model pickup blocking a value far from the existing software state.
        if (pickup.get(key(g, k)) && Math.abs(this.getValue(g, k) - v) > 0.1) return;
        values.set(key(g, k), v);
        if (g === '[RX3BeatFx]' && k === 'deck_route' && v) nativeRoutes.push(v);
    },
    setParameter(g, k, v) { this.setValue(g, k, v); },
    softTakeover(g, k, enabled) { pickup.set(key(g, k), enabled); },
    softTakeoverIgnoreNextValue() {}, makeConnection() {},
    beginTimer() { return 1; }, stopTimer() {},
};
const midi = {sendShortMsg() {}, sendSysexMsg(message) { queries.push([...message]); }};
const controllers = path.join(__dirname, '../controllers');
const load = (directory, ...files) => {
    const context = vm.createContext({engine, midi, script: {crossfaderCurve() {}}});
    for (const file of files) {
        vm.runInContext(fs.readFileSync(path.join(controllers, directory, file), 'utf8'), context);
    }
    return context;
};
const folder = 'Pioneer_DDJ_FLX4_RX3';
const {PioneerDDJFLX4: flx4} = load(folder, 'Pioneer-DDJ-FLX4-script.js');
const xml = fs.readFileSync(path.join(controllers, folder, 'Pioneer-DDJ-FLX4-RX3.midi.xml'), 'utf8');
const bindings = new Map();
for (const [, control] of xml.matchAll(/<control>([\s\S]*?)<\/control>/g)) {
    const field = name => control.match(new RegExp(`<${name}>(.*?)</${name}>`))[1];
    const key = field('key');
    if (key.startsWith('PioneerDDJFLX4.')) {
        bindings.set(`${Number(field('status'))}:${Number(field('midino'))}`,
            [flx4[key.split('.')[1]], field('group')]);
    }
}
const send = (status, control, value) => {
    const [handler, group] = bindings.get(`${status}:${control}`);
    handler(status & 0xF, control, value, status, group);
};
const unit = '[EffectRack1_EffectUnit1]';
const {PioneerDDJ400: ddj400} = load('Pioneer_Roland_RX3', 'Pioneer-DDJ-400-script.js');
engine.makeUnbufferedConnection = engine.makeConnection;
for (const [mapping, model] of [[flx4, 0x0405], [ddj400, 0x0206]]) {
    for (let connection = 0; connection < 2; ++connection) {
        values.set(key('[Channel1]', 'rate'), -0.8);
        values.set(key('[Channel2]', 'rate'), 0.8);
        values.set(key(unit, 'mix'), 0.9);
        mapping.init();
        assert.deepEqual(queries.at(-1),
            [0xF0, 0, 0x40, 5, 0, 0, model >> 8, model & 0xFF, 0, 3, 1, 0xF7]);
        mapping.tempoSliderLSB(0, 0x20, 127, 0xB0, '[Channel1]');
        assert.equal(engine.getValue('[Channel1]', 'rate'), -0.8, 'orphan LSB must not set tempo');
        for (const [group, msb] of [['[Channel1]', 16], ['[Channel2]', 112]]) {
            mapping.tempoSliderMSB(0, 0, msb, 0xB0, group);
            mapping.tempoSliderLSB(0, 0x20, 0, 0xB0, group);
            assert.equal(engine.getValue(group, 'rate'), 1 - msb / 64);
            assert.equal(pickup.get(key(group, 'rate')), true);
        }
        mapping.beatFxLevelDepthRotate(4, 2, 0);
        assert.equal(engine.getValue(unit, 'mix'), 0);
        assert.equal(pickup.get(key(unit, 'mix')), true);
    }
}
// Position reports are separate from keepalive. Replay the FLX4 snapshot
// bindings, changing values on the next connection to catch stale state.
for (const [channel1, channel2] of [[127, 0], [0, 127]]) {
    values.set(key('[RX3BeatFx]', 'controller_api'), 0);
    flx4.init();
    const before = queries.length;
    send(0x90, 0x17, channel1);
    send(0x91, 0x17, channel2);
    send(0x94, 0x10, channel1);
    send(0x95, 0x11, channel2);
    send(0xB4, 0x02, 73);
    assert.equal(engine.getValue('[Channel1]', 'rx3_vinyl_mode'), channel1 / 127);
    assert.equal(engine.getValue('[Channel2]', 'rx3_vinyl_mode'), channel2 / 127);
    assert.equal(engine.getValue(unit, 'group_[Channel1]_enable'), channel1 / 127);
    assert.equal(engine.getValue(unit, 'group_[Channel2]_enable'), channel2 / 127);
    engine.setValue('[RX3BeatFx]', 'controller_api', 2);
    flx4.sendKeepAlive();
    assert.equal(engine.getValue('[RX3BeatFx]', 'amount'), 73 / 127);
    assert.equal(nativeRoutes.at(-1), channel1 ? 1 : 2);
    assert.deepEqual(queries.slice(before), [[0xF0, 0, 0x40, 5, 0, 0, 4, 5, 0, 0x50, 2, 0xF7]]);
}
assert.deepEqual(nativeRoutes, [1, 2], 'apply each initial route once when the skin becomes ready');
const {DJCi500: hercules} = load('Hercules_DJControl_Inpulse_500_RX3',
    'midi-components-0.0.js', 'Hercules-DJControl-Inpulse-500-RX3-script.js');
const master = '[Master]';
hercules.crossfaderEnable(0, 0x18, 0);
hercules.crossfader(0, 6, 127, 0xB0, master);
assert.equal(engine.getValue(master, 'crossfader'), 0, 'disabled switch keeps the crossfader centered');
hercules.crossfaderSetCurve(0, 0x0B, 127);
hercules.crossfaderEnable(0, 0x18, 127);
assert.equal(engine.getValue(master, 'crossfader'), 1, 'reenabling applies the current physical position');
console.log('DDJ-FLX4 and DDJ-400 position sync, FLX4 switch reports and Inpulse 500 crossfader state: OK');
