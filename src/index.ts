import { Builder, Browser, By, until } from 'selenium-webdriver';
import assert from 'node:assert/strict';

const BASE_URL = 'https://www.saucedemo.com/';
const USERNAME = 'standard_user';
const PASSWORD = 'secret_sauce';

async function main() {
  const driver = await new Builder().forBrowser(Browser.CHROME).build();

  try {
    console.log('Membuka login page');
    await driver.get(BASE_URL);
    await driver.wait(until.elementLocated(By.id('login-button')), 10000);
    console.log('Halaman login terbuka');
    await driver.sleep(5000);

    console.log('input username dan password');
    await driver.findElement(By.id('user-name')).sendKeys(USERNAME);
    await driver.findElement(By.id('password')).sendKeys(PASSWORD);
    console.log('Form login sudah terisi');
    await driver.sleep(5000);

    console.log('press login button');
    await driver.findElement(By.id('login-button')).click();

    await driver.wait(until.urlContains('/inventory.html'), 10000);
    await driver.wait(until.elementLocated(By.css('.inventory_list')), 10000);
    console.log('Halaman produk terbuka, login berhasil');
    await driver.sleep(5000);

    console.log('Verifikasi hasil login');

    const url = await driver.getCurrentUrl();
    assert.equal(url, 'https://www.saucedemo.com/inventory.html', 'URL halaman produk tidak sesuai');
    console.log('  OK  URL = ' + url);

    const Title = await driver.findElement(By.css('.title')).getText();
    assert.equal(Title, 'Products', 'Title tidak sesuai');
    console.log('  OK  Judul halaman = ' + Title);


    console.log('HASIL TEST: PASS - login berhasil');

  } catch (err) {


    console.log('HASIL TEST: FAIL - ' + err);

  } finally {

    await driver.sleep(5000);
    await driver.quit();

  }
}

main();