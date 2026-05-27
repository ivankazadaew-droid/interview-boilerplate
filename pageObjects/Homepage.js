
class Homepage {

    get searchInput() {
        return $('[data-test-id="search-dialog-input"]')
    }

    searchResult(task) {
        return $(`a[href*="/browse/${task}"]`)
    }

    async searchForTask(task) {
        await this.searchInput.click()
        await this.searchInput.clearValue()
        await this.searchInput.setValue(task)
        await this.searchResult(task).waitForDisplayed()
        await this.searchResult(task).click()
    }


}
module.exports = new Homepage()