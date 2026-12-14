// Exercise each possible set of mistakes in a six-question topic, then retry.
// No student records, browser state or network access are needed.
const assert = require('node:assert/strict');
const { createSession, answer, advance, record, analytics, csv, validRecords } =
  require('../src/core.js');
const { topics, questions } = require('../src/questions.js');

function complete(items, topic, mistakes) {
  const session = createSession(items, topic, 'Demo A');
  for (const q of items) {
    const choice = mistakes.has(q.id) ? (q.answer + 1) % q.options.length : q.answer;
    assert.ok(answer(session, choice), q.id);
    assert.ok(advance(session), q.id);
  }
  return record(session, '2026-12-14T00:00:00.000Z');
}

for (const { id, name } of topics) {
  const items = questions.filter(q => q.topic === id);
  assert.equal(items.length, 6, 'Update the rehearsal bounds if topic length changes');
  const patterns = 2 ** items.length;
  for (let mask = 0; mask < patterns; mask++) {
    const missed = new Set(items.filter((q, i) => mask & (1 << i)).map(q => q.id));
    const first = complete(items, id, missed);
    const attempts = [first];
    assert.deepEqual(first.missed, [...missed]);
    assert.equal(first.correct, items.length - missed.size);
    if (missed.size) {
      const retry = complete(items.filter(q => first.missed.includes(q.id)), id, new Set());
      assert.equal(retry.percent, 100);
      assert.equal(retry.total, missed.size);
      attempts.push(retry);
    }
    assert.ok(validRecords(attempts));
    const a = analytics(attempts);
    const count = items.length + missed.size;
    assert.equal(a.attempts, missed.size ? 2 : 1);
    assert.equal(a.learners, 1);
    assert.equal(a.total, count);
    assert.equal(a.correct, items.length);
    assert.equal(a.accuracy, Math.round(100 * items.length / count));
    assert.equal(csv(attempts).split('\n').length, attempts.length + 1);
  }
  console.log(name + ' | ' + patterns + ' mistake patterns passed');
}
