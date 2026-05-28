
class Homepage {

    get searchInput() {
        return $('[data-test-id="search-dialog-input"]')
    }

    async searchForTask(task) {
        // await this.searchInput.clearValue()
        await this.searchInput.setValue(task)
    }


}
module.exports = new Homepage()