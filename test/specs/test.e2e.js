const { browser, expect } = require('@wdio/globals');
const homepage = require('../../pageObjects/homepage');
const TablePage = require('../../pageObjects/TablePage');

describe('LXIN-1 Task Page', () => {

    it('navigates to the task via search', async () => {
        await browser.url('/jira/')
        await homepage.searchForTask('LXIN-1')
        await TablePage.tableIsVisible()
    })

    it('filters approved employees with 7+ hours', async () => {
        const employees = await TablePage.getFilteredEmployees('Approved', 7)
        expect(employees.length).toBeGreaterThan(2)
        expect(employees).not.toContain('John Doe')
    })
});
