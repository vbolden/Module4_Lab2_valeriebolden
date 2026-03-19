// ADD VARIABLES
let itemInput = document.getElementById("itemInput");
let addBtn = document.getElementById("add");
let removeBtn = document.getElementById("remove")
let cartList = document.getElementById("list")
let shoppingList = [];

// ADD ITEM BUTTON

addBtn.addEventListener("click", addItem());
removeBtn.addEventListener("click", removeLastItem());

function addItem() {
    let item = itemInput.value;

    if (!shoppingList.includes(item)) {
        return
    }

    shoppingList.push(item)
    renderList();
}

function removeLastItem() {
    return shoppingList.pop()
}

function renderList() {
    cartList.innerHTML = "";
    for(let i = 0; i < shoppingList.length; i++){
        let listItem = document.createElement("li");
        listItem.innerText = shoppingList[i];
        cartList.appendChild(item)
}
}

function displayList() {
    console.log(shoppingList)
}

function filterItems() {
    let result = shoppingList.filter((item) => item.length <= 5);
    console.log(result)
}

