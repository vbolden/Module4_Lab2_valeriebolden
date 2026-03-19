// TASK 1

let shoppingList = []

function addItem(item) {
    return shoppingList.push(item)
}

function removeLastItem() {
    return shoppingList.pop()
}

function displayList() {
    console.log(shoppingList)
}

addItem("apple")
addItem("pear")
removeLastItem()
displayList()

