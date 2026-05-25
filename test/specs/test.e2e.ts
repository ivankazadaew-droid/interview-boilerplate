import { expect } from '@wdio/globals'

describe('Suite', () => {
    it('test', async () => {
        await browser.url('/');
        await expect(browser).toHaveTitle('Google');
    });
});

