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

function filterItems() {
    let result = shoppingList.filter((item) => item.length <= 5);
    console.log(result)
}

addItem("apple")
addItem("pear")
addItem("pear")
addItem("peach")
addItem("broccoli")
addItem("banana")
removeLastItem()
filterItems()
displayList()
