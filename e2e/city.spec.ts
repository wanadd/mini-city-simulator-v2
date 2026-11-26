import {test,expect,type Page} from '@playwright/test';
async function ready(page:Page){await page.goto('./');await expect(page.getByTestId('scene').locator('canvas')).toBeVisible();await expect.poll(async()=>Number(await page.getByTestId('scene').getAttribute('data-fps')),{timeout:15000}).toBeGreaterThan(0)}
async function coordinate(page:Page,x:number,y:number){await page.getByRole('button',{name:'Справка',exact:true}).click();await page.getByLabel('Координаты клетки').fill(x+', '+y);await page.getByRole('button',{name:'Выбрать',exact:true}).click()}
test('desktop construction, undo, local save/load, tax and simulation',async({page})=>{
 const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));await ready(page);
 await page.getByRole('button',{name:'Новый город',exact:true}).click();await page.getByRole('button',{name:/Чистый участок/}).click();
 const money=page.getByTestId('metric-Казна');await expect(money).toContainText('40');
 await page.getByTestId('tool-road').click();await coordinate(page,2,2);await expect(money).toContainText('39');
 await page.getByTestId('tool-home').click();await coordinate(page,2,3);await expect(page.getByText('Жильё — построено')).toBeVisible();
 await expect(page.getByText('Нехватка электричества')).toBeVisible();
 await page.getByTestId('tool-power').click();await coordinate(page,2,1);await expect(page.getByText('Инфраструктура в норме')).toBeVisible();
 await page.getByRole('button',{name:'Сохранить',exact:true}).click();const saved=await money.innerText();
 await page.getByRole('button',{name:'Отмена',exact:true}).click();await expect(page.getByText('Нехватка электричества')).toBeVisible();
 await page.getByRole('button',{name:'Загрузить',exact:true}).click();await expect(money).toHaveText(saved);
 await page.locator('#tax').fill('15');await expect(page.getByText('15%',{exact:true})).toBeVisible();
 await page.getByRole('button',{name:'Скорость 4x'}).click();await expect.poll(async()=>await page.getByTestId('metric-Население').innerText()).not.toBe('0');await page.getByRole('button',{name:'Пауза',exact:true}).click();
 expect(errors).toEqual([]);
});
test('share URL opens independent city; malformed data is recoverable',async({browser,page})=>{
 await ready(page);await page.getByRole('button',{name:'Поделиться',exact:true}).click();const url=await page.locator('#share-url').inputValue();expect(url).toContain('#city=');
 const money=await page.getByTestId('metric-Казна').innerText();const copy=await browser.newPage();await copy.goto(url);await expect(copy.getByTestId('metric-Казна')).toHaveText(money);
 await copy.getByRole('button',{name:'Новый город',exact:true}).click();await copy.getByRole('button',{name:/Чистый участок/}).click();await expect(page.getByTestId('metric-Казна')).toHaveText(money);
 await copy.goto(url.split('#')[0]+'#city=bad');await expect(copy.getByText(/Ссылка повреждена/)).toBeVisible();await copy.close();
});
test('day, night, map layers and mobile viewport screenshots',async({page})=>{
 await ready(page);await page.getByRole('button',{name:'Закрыть уведомление'}).click().catch(()=>{});await page.screenshot({path:'screenshots/day.png'});console.log('Desktop FPS:',await page.getByTestId('scene').getAttribute('data-fps'),'draw calls:',await page.getByTestId('scene').getAttribute('data-drawcalls'));
 await page.getByRole('button',{name:'Ночной режим'}).click();await expect(page.locator('.app')).toHaveClass(/night/);await page.waitForTimeout(500);await page.screenshot({path:'screenshots/night.png'});
 await page.getByRole('button',{name:'Энергия',exact:true}).click();await expect(page.getByRole('button',{name:'Энергия',exact:true})).toHaveClass(/active/);
 await page.getByRole('button',{name:'Дневной режим'}).click();await page.getByRole('button',{name:'Карта',exact:true}).click();await page.setViewportSize({width:390,height:844});await page.waitForTimeout(1200);
 await expect(page.getByRole('button',{name:'Строить',exact:true})).toBeVisible();await expect(page.getByTestId('scene').locator('canvas')).toBeVisible();expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);await page.screenshot({path:'screenshots/mobile.png'});console.log('Mobile FPS:',await page.getByTestId('scene').getAttribute('data-fps'),'draw calls:',await page.getByTestId('scene').getAttribute('data-drawcalls'));
 await page.getByRole('button',{name:'Строить',exact:true}).click();await expect(page.getByTestId('tool-home')).toBeVisible();await page.getByTestId('tool-home').click();await coordinate(page,1,1);await expect(page.getByText('Жильё — построено')).toBeVisible();
});
test('actual canvas pointer builds and camera drag does not build',async({page})=>{
 await ready(page);await page.getByRole('button',{name:'Новый город',exact:true}).click();await page.getByRole('button',{name:/Чистый участок/}).click();
 const budget=page.getByTestId('metric-Казна'),canvas=page.getByTestId('scene').locator('canvas');await page.getByTestId('tool-road').click();
 const b=(await canvas.boundingBox())!,x=b.x+b.width/2,y=b.y+b.height/2;await page.mouse.click(x,y);await expect(budget).not.toHaveText('40 000 ₽');
 const before=await budget.innerText();await page.mouse.move(x+30,y+40);await page.mouse.down();await page.mouse.move(x+150,y+80,{steps:12});await page.mouse.up();await expect(budget).toHaveText(before);
 await page.keyboard.press('Escape');await expect(page.getByRole('button',{name:/Осмотр территории/})).toHaveClass(/active/);
});
test('mobile touch construction and sharing controls',async({browser})=>{
 const context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:2});const page=await context.newPage();
 try{await ready(page);await page.getByRole('button',{name:'Новый город',exact:true}).click();await page.getByRole('button',{name:/Чистый участок/}).click();await page.getByRole('button',{name:'Строить',exact:true}).click();await page.getByTestId('tool-road').click();
 const box=(await page.getByTestId('scene').locator('canvas').boundingBox())!;await page.touchscreen.tap(box.x+box.width/2,box.y+box.height/2);await expect(page.getByText('Дорога — построено')).toBeVisible();
 await page.getByRole('button',{name:'Поделиться',exact:true}).click();await expect(page.locator('#share-url')).toHaveValue(/#city=/);
 }finally{await context.close()}
});
