const test = require('node:test');
const assert = require('node:assert/strict');
const { validateTitle, createService } = require('../../src/taskService');
const { memoryRepository } = require('../../src/repositories');
test('rechaza título vacío', () => assert.throws(() => validateTitle('  '), /no vacío/));
test('recorta título y crea tarea', async () => {
  const service = createService(memoryRepository());
  const created = await service.create({ title: '  CI/CD  ' });
  assert.equal(created.title, 'CI/CD'); // corrijo el fallo (c)
  // assert.equal(created.title, 'FALLO_TEST');
  assert.equal((await service.list()).length, 1);
});
test('completa tarea y da 404 para la inexistente', async () => {
  const service = createService(memoryRepository());
  const created = await service.create({ title: 'Probar' });
  assert.equal((await service.complete(created.id)).done, true);
  await assert.rejects(() => service.complete(987), /no encontrada/);
});
test('fallo intencionado para comprobar CI', () => assert.equal(1, 2));
