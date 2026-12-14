import test from 'node:test';
import assert from 'node:assert/strict';
import {parseCSV,validateBank,importBank,draw,grade,mean,validateHistory} from '../core.mjs';
test('CSV quoted commas and CRLF',()=>assert.deepEqual(parseCSV('topic,prompt\r\nScience,"Explain, with examples"'),[['topic','prompt'],['Science','Explain, with examples']]));
test('CSV escaped quotes and multiline fields',()=>assert.equal(parseCSV('prompt\n"A ""quote""\nand line"')[1][0],'A "quote"\nand line'));
test('invalid quoting',()=>assert.throws(()=>parseCSV('"oops')));
test('CSV import',()=>assert.equal(importBank('prompt,topic\nQuestion,Math','csv')[0].topic,'Math'));
test('JSON import and defaults',()=>assert.equal(importBank('[{"prompt":"Question"}]','json')[0].topic,'General'));
test('empty and invalid bank rejected',()=>{assert.throws(()=>validateBank([]));assert.throws(()=>validateBank([{prompt:' '}]));});
test('draw unique and bounded',()=>{assert.equal(new Set(draw([1,2,3],3,()=>0)).size,3);assert.equal(draw([1,2],8,()=>0).length,2);});
test('grade and invalid scores',()=>{assert.equal(grade([4,2,0,2]),50);assert.throws(()=>grade([5]));});
test('history mean',()=>{assert.equal(mean([]),null);assert.equal(mean([{score:50},{score:100}]),75);});

test('reject duplicate questions regardless of case',()=>assert.throws(()=>validateBank([{prompt:'Question'},{prompt:' question '}])));
test('CSV rejects malformed row widths and formats',()=>{assert.throws(()=>importBank('topic,prompt\nScience','csv'));assert.throws(()=>importBank('x','txt'));});
test('CSV BOM and UTF-8',()=>assert.equal(importBank('\uFEFFtopic,prompt\nÉtica,¿Por qué?','csv')[0].prompt,'¿Por qué?'));
test('bank bounds',()=>{assert.throws(()=>validateBank(Array.from({length:1001},(_,i)=>({prompt:String(i)}))));assert.throws(()=>validateBank([{prompt:'x'.repeat(2001)}]));});
test('history validates timestamps and counts',()=>assert.deepEqual(validateHistory([{date:'2026-01-01T00:00:00Z',score:75,count:2},{date:'oops',score:75,count:2},{date:'2026-01-01',score:101,count:2},{date:'2026-01-01',score:50,count:0}]),[{date:'2026-01-01T00:00:00Z',score:75,count:2}]));
test('input is not mutated by draw',()=>{const a=[1,2,3];draw(a,3,()=>0);assert.deepEqual(a,[1,2,3]);});
