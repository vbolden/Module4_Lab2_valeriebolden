// TASK 1

let shoppingList = []

function addItem(item) {
    if (!shoppingList.includes(item)) {
        return shoppingList.push(item)
    }

}

function removeLastItem() {
    return shoppingList.pop()
}

function displayList() {
    console.log(shoppingList)
}

addItem("apple")
addItem("pear")
addItem("pear")
// removeLastItem()
displayList()
