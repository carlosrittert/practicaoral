import { test, expect } from '@playwright/test';
test.beforeEach(async ({page})=>{await page.goto('/');});
test('practice, rubric, history and language', async ({page})=>{
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await expect(page.locator('#bankCount')).toHaveText('6');
  await page.locator('#count').fill('2');await page.locator('#start').click();
  await expect(page.locator('#position')).toHaveText('1 / 2');
  await page.locator('#next').click();await expect(page.locator('#rubricMessage')).toContainText('Selecciona');
  const first=await page.locator('#prompt').innerText();
  for(const s of await page.locator('#criteria select').all())await s.selectOption('4');
  await page.locator('#next').click();await expect(page.locator('#position')).toHaveText('2 / 2');
  expect(await page.locator('#prompt').innerText()).not.toBe(first);
  for(const s of await page.locator('#criteria select').all())await s.selectOption('2');
  await page.locator('#next').click();await expect(page.locator('#average')).toHaveText('75%');
  await page.reload();await expect(page.locator('#sessionCount')).toHaveText('1');
  await page.locator('#lang').selectOption('en');await expect(page.locator('#start')).toHaveText('Start practice');
  expect(errors).toEqual([]);
});
test('create, edit, import, export, reset and reject duplicates',async({page})=>{
  await page.locator('#newPrompt').fill('A new question?');await page.locator('#newTopic').fill('Demo');
  await page.locator('#saveQuestion').click();await expect(page.locator('#bankCount')).toHaveText('7');
  await page.locator('#bankList li').filter({hasText:'A new question?'}).getByRole('button',{name:'Editar'}).click();
  await page.locator('#newPrompt').fill('Updated question?');await page.locator('#saveQuestion').click();
  await expect(page.locator('#bankList')).toContainText('Updated question?');
  await page.locator('#newPrompt').fill('Updated question?');await page.locator('#saveQuestion').click();await expect(page.locator('#message')).toContainText('Duplicate');
  page.on('dialog',d=>d.accept());
  await page.locator('#file').setInputFiles({name:'bank.csv',mimeType:'text/csv',buffer:Buffer.from('topic,prompt\nDemo,Question one\nDemo,Question two')});
  await expect(page.locator('#bankCount')).toHaveText('2');
  const download=page.waitForEvent('download');await page.locator('#exportBank').click();expect((await download).suggestedFilename()).toBe('questions.json');
  await page.locator('#resetBank').click();await expect(page.locator('#bankCount')).toHaveText('6');
});
test('mobile viewport and keyboard session',async({page})=>{
  await page.setViewportSize({width:390,height:844});
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
  await page.locator('#start').focus();await page.keyboard.press('Enter');
  await expect(page.locator('#prompt')).toBeFocused();await expect(page.locator('#exam')).toBeVisible();
  page.once('dialog',d=>d.accept());await page.locator('#cancel').click();await expect(page.locator('#exam')).toBeHidden();
});
