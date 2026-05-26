import { browser, expect } from '@wdio/globals'
import homepage from '../../pageObjects/homepage';
import TablePage from '../../pageObjects/TablePage';

describe('Suite', () => {

    beforeEach(async () => {
        await browser.url('https://lxinterview.atlassian.net/jira/')
    })


    it('tests the search bar', async function () {
        const task = "LXIN-1"
        await homepage.searchForTask(task)

        await TablePage.tableIsVisible()
    });
});