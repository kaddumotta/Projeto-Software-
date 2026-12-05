import { test } from 'node:test';
import assert from 'node:assert/strict';
import { dataAtividadeValida, dataNascimentoValida, idDocumentoPresenca, nomeValido, normalizarNome, statusValido } from './domain-rules.ts';

test('normaliza e valida nome obrigatório e limite de 100 caracteres',()=>{assert.equal(normalizarNome('  Alex Silva  '),'Alex Silva');assert.equal(nomeValido('   '),false);assert.equal(nomeValido('x'.repeat(101)),false);assert.equal(nomeValido('x'.repeat(100)),true);});
test('valida data real, formato ISO e impede data futura',()=>{assert.equal(dataNascimentoValida('2000-02-29','2026-12-05'),true);assert.equal(dataNascimentoValida('2001-02-29','2026-12-05'),false);assert.equal(dataNascimentoValida('2027-01-01','2026-12-05'),false);assert.equal(dataNascimentoValida('05/12/2000','2026-12-05'),false);});
test('valida data da atividade e impede data futura',()=>{assert.equal(dataAtividadeValida('2026-12-05','2026-12-05'),true);assert.equal(dataAtividadeValida('2026-12-06','2026-12-05'),false);});
test('gera chave determinística para impedir presença duplicada',()=>{assert.equal(idDocumentoPresenca('p1','a1','2026-12-05'),'p1_a1_2026-12-05');assert.equal(idDocumentoPresenca('p1','a1','2026-12-05'),idDocumentoPresenca('p1','a1','2026-12-05'));});
test('aceita somente estados definidos de presença',()=>{assert.equal(statusValido('presente'),true);assert.equal(statusValido('ausente'),true);assert.equal(statusValido('talvez'),false);});
