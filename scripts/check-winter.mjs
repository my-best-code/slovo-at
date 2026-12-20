// Последний день снега считается по времени Зальцбурга. Запуск: node scripts/check-winter.mjs
import assert from 'node:assert/strict';
import { inSeason } from '../src/winter/season.ts';

assert.equal(inSeason('2027-01-14', new Date('2027-01-14T22:59:59Z')), true); // 23:59 в Зальцбурге
assert.equal(inSeason('2027-01-14', new Date('2027-01-14T23:00:00Z')), false); // уже 15 января
assert.equal(inSeason(null, new Date('2026-12-24T12:00:00Z')), false); // выключено
console.log('Зимний выключатель: ок');
