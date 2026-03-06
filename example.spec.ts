import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
});

test('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Click the get started link.
  await page.getByRole('link', { name: 'Get started' }).click();

  // Expects page to have a heading with the name of Installation.
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});


test('create a locator',async({page}) =>{
  await page.goto('https://playwirght.dev/')
  const getstarted =  page.getByRole('link',{name:'get started'})
  await expect(getstarted).toBeVisible();
  await getstarted.click() 
}
)

test.describe('navigation',()=>{
  test.beforeEach(async({page})=>{
      await page.goto("https://playwright.dev/");
  })  
  test('main navigation',async({page})=>{
    await expect(page).toHaveURL("https://playwright.dev/")
})
})
