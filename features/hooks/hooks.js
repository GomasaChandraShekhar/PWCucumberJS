const { After, Before, Status } = require('@cucumber/cucumber');
const { BeforeStep, AfterStep, BeforeAll, AfterAll } = require('@cucumber/cucumber');
const { PageObjectManager } = require('../../pages/pageObjectManager');
const playwright = require('@playwright/test');
const { expect } = require('@playwright/test');

let browser;
let context;
let page;

BeforeAll(async function () {
    browser = await playwright.chromium.launch({ headless: false });
});

AfterAll(async function () {
    await this.browser?.close();
});

Before(async function () {
    context = await browser.newContext({ viewport: { width: 1500, height: 690 } })
    this.page = await context.newPage();
    this.poManager = new PageObjectManager(this.page);
});

After(async function () {
    await this.page?.close();
    await context?.close();

});

// BeforeStep(async function () {
//     // This hook will be executed before all steps in a scenario with tag @foo
//     console.log("I am the BeforeStep hook");
// });

AfterStep(async function ({ result }) {
    if (result.status === Status.FAILED) {
        const screenshot = await this.page.screenshot();
        this.attach(screenshot, "image/png");
    }
});



