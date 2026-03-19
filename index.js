// TASK 1

let shoppingList = []

function addItem(item) {
    return shoppingList.push(item)
}

function removeLastItem() {
    return shoppingList.pop()
}

addItem("apple")
addItem("pear")

console.log(shoppingList)

removeLastItem()

console.log(shoppingList)
