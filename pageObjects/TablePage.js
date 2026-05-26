class TablePage {

    get tableSelector() {
        return $('[data-testid="renderer-table"]')
    }

    async tableIsVisible() {
        this.TablePage.tableSelector.waitForExist()
    }

}
module.exports = new TablePage()