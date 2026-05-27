class TablePage {

    get tableSelector() {
        return $('[data-testid="renderer-table"]')
    }

    get tableRows() {
        return $$('[data-testid="renderer-table"] tbody tr:not(:first-child)')
    }

    async tableIsVisible() {
        await this.tableSelector.waitForDisplayed()
    }

    async getFilteredEmployees(status, minHours) {
        const rows = await this.tableRows
        const result = []
        for (const row of rows) {
            const cells = await row.$$('td')
            const name = (await cells[0].getText()).trim()
            const hours = parseFloat(await cells[2].getText())
            const rowStatus = (await cells[3].getText()).trim()
            if (rowStatus === status && hours >= minHours) {
                result.push(name)
            }
        }
        return result
    }

}
module.exports = new TablePage()