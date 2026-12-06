#!/usr/bin/env node
// Verify browser-only FLX4 callbacks without requiring physical hardware.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const source = fs.readFileSync(path.join(__dirname, '../controllers/Pioneer_DDJ_FLX4_RX3/Pioneer-DDJ-FLX4-RX3-Browser.js'), 'utf8');

function mapping(native) {
    const values = new Map([
        ['[RX3Browser]:enabled', native ? 1 : 0],
        ['[Tab]:current', 0],
        ['[Skin]:show_maximized_library', 0],
    ]);
    const writes = [], timers = new Map();
    let now = 1000, nextTimer = 1;
    const engine = {
        beginTimer(ms, callback) {
            const id = nextTimer++;
            timers.set(id, {at: now + ms, callback});
            return id;
        },
        stopTimer(id) {timers.delete(id);},
        getValue(group, key) { return values.get(`${group}:${key}`) || 0; },
        setValue(group, key, value) {
            writes.push([group, key, value]);
            values.set(`${group}:${key}`, value);
            // A stock Mixxx skin has no NauticMixxx tab stack: its library
            // maximization control changes, but [Tab],current stays at zero.
            if (native && group === '[Tab]' && key === 'library' && value === 1) values.set('[Tab]:current', 1);
            if (native && group === '[Tab]' && key === 'overview' && value === 1) values.set('[Tab]:current', 0);
        },
    };
    const context = vm.createContext({engine, Date: {now: () => now}});
    vm.runInContext(fs.readFileSync(path.join(__dirname,"../controllers/Pioneer_DDJ_FLX4_RX3/Nautic-RX3-Encoder-FLX4.js"),"utf8"),context);
    vm.runInContext(source, context);
    return {m: context.NauticFLX4Browser, values, writes, timers,
        advance(ms, fire = true) {
            now += ms;
            if (fire) for (const [id, timer] of [...timers]) {
                if (timer.at <= now) {timers.delete(id); timer.callback();}
            }
        }};
}

for (const native of [false, true]) {
    const {m, values, writes} = mapping(native);
    m.turn(0, 0, 1);
    assert.equal(writes.length, 0, 'turn must not leave performance');
    m.enter(0, 0, 127);m.enter(0, 0, 0);
    assert.equal(values.get('[Skin]:show_maximized_library'), 1, 'encoder opens browser');
    assert.equal(values.get('[Tab]:current'), native ? 1 : 0,
        'stock Mixxx does not provide the NauticMixxx tab state');
    assert.equal(writes.some(([g, k]) => k === 'GoToItem' || k === 'enter'), false,
        'first press must not also select an item');
    m.turn(0, 0, 1);
    m.turn(0, 0, 127);
    const moveGroup = native ? '[RX3Browser]' : '[Library]';
    assert.equal(writes.some(([g, k, v]) => g === moveGroup &&
        (native ? k === 'move' && v === 1 : k === 'MoveDown' && v === 1)), true);
    assert.equal(writes.some(([g, k, v]) => g === moveGroup &&
        (native ? k === 'move' && v === -1 : k === 'MoveUp' && v === 1)), true);
    m.enter(0, 0, 127);m.enter(0, 0, 0);
    assert.equal(writes.some(([g, k, v]) => g === moveGroup &&
        k === (native ? 'enter' : 'GoToItem') && v === 1), true);
    m.back(0, 0, 127);
    assert.equal(writes.some(([g, k, v]) => g === moveGroup &&
        k === (native ? 'back' : 'MoveLeft') && v === 1), true);
    m.source(0, 0, 127);
    assert.equal(writes.some(([g, k, v]) => g === (native ? '[RX3Browser]' : '[Library]') &&
        k === (native ? 'source' : 'focused_widget') && v === (native ? 1 : 2)), true);
    m.view(0, 0, 0);
    assert.equal(values.get('[Skin]:show_maximized_library'), 1,
        'releasing VIEW must not close the browser');
    m.view(0, 0, 127);
    assert.equal(values.get('[Skin]:show_maximized_library'), 0,
        'VIEW returns to performance without loading a track');
    assert.equal(values.get('[Tab]:current'), 0, 'native tab returns to performance');
    m.view(0, 0, 0);
    assert.equal(values.get('[Skin]:show_maximized_library'), 0,
        'releasing VIEW must not reopen the browser');
    m.view(0, 0, 127);
    assert.equal(values.get('[Skin]:show_maximized_library'), 1, 'VIEW reopens browser');
}
process.stdout.write('DDJ-FLX4 browser mapping: 2 modes passed\n');


// Replay the actual SHIFT + BROWSE binding (0x96 / 0x42), rather than
// calling back() directly and bypassing the encoder gesture classifier.
for (const native of [false, true]) {
    for (const release of ['zero', 'note-off', 'shift-first']) {
        const f = mapping(native);
        f.m.open(); f.writes.length = 0;
        const group = native ? '[RX3Browser]' : '[Library]';
        const back = native ? 'back' : 'MoveLeft';
        const backs = () => f.writes.filter(([g, k, v]) => g === group && k === back && v === 1);
        f.m.shortcut(6, 0x42, 127, 0x96, '[Library]');
        f.m.shortcut(6, 0x42, 127, 0x96, '[Library]');
        assert.equal(backs().length, 0, 'wait for release to classify a short press');
        assert.equal(f.timers.size, 1, 'duplicate Note On schedules only one hold');
        f.advance(100);
        const callback = release === 'shift-first' ? f.m.enter : f.m.shortcut;
        const value = release === 'note-off' ? 64 : 0;
        const status = release === 'note-off' ? 0x86 : 0x96;
        callback(6, release === 'shift-first' ? 0x41 : 0x42, value, status, '[Library]');
        callback(6, 0x42, 0, 0x86, '[Library]');
        f.advance(3000);
        assert.equal(backs().length, 1, `${native}/${release}: SHIFT + BROWSE goes back once`);
        assert.equal(f.timers.size, 0, 'release cancels the hold timer');
        assert(!f.writes.some(([g, k]) => /Channel/.test(g) || /Load.*Track/.test(k) ||
            k === 'enter' || k === 'GoToItem' || k === 'toggle'), 'BACK cannot enter, load or toggle SHORTCUT');
    }
    for (const fire of [true, false]) {
        const f = mapping(native);
        f.m.open(); f.writes.length = 0;
        f.m.shortcut(6, 0x42, 127, 0x96, '[Library]');
        f.advance(2000, fire);
        f.m.shortcut(6, 0x42, 0, 0x96, '[Library]');
        assert.equal(f.writes.filter(([g, k, v]) => g === '[RX3Shortcut]' && k === 'toggle' && v === 1).length,
            1, 'SHIFT hold opens SHORTCUT once, including a delayed timer');
        assert(!f.writes.some(([g, k]) => k === 'back' || k === 'MoveLeft'), 'hold release cannot also go back');
    }
    for (const overlay of ['[RX3Info]', '[RX3Shortcut]']) {
        const f = mapping(native);
        f.m.open(); f.values.set(`${overlay}:visible`, 1); f.writes.length = 0;
        f.m.shortcut(6, 0x42, 127, 0x96, '[Library]');
        f.m.shortcut(6, 0x42, 0, 0x96, '[Library]');
        assert(!f.writes.some(([g, k]) => k === 'back' || k === 'MoveLeft'),
            'a covered browser must not receive SHIFT + BROWSE');
    }
    const moved = mapping(native);
    moved.m.open(); moved.writes.length = 0;
    moved.m.shortcut(6, 0x42, 127, 0x96, '[Library]');
    moved.m.turn(6, 0x40, 1, 0xB6, '[Library]');
    moved.m.shortcut(6, 0x42, 0, 0x96, '[Library]');
    assert(!moved.writes.some(([g, k]) => k === 'back' || k === 'MoveLeft'),
        'turning while held consumes the press');
}
console.log('FLX4 SHIFT + BROWSE: short BACK, release variants, hold, overlays and turn cancellation passed');
