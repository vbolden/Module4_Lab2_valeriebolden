//VARIABLES 
let itemInput = document.getElementById("itemInput");
let addItemButton = document.getElementById("add");
let removeItemButton = document.getElementById("remove");
let cartList = document.getElementById("list");

// EMPTY ARRAY
let shoppingList = [];

// BUTTON EVENT LISTENERS
addItemButton.addEventListener('click', addItem);
removeItemButton.addEventListener('click', removeLastItem)


// FUNCTIONS
function addItem() {
    let item = itemInput.value;

    if (shoppingList.includes(item)) {
        alert("Item is already in cart.")
        itemInput.value = "";
        return
    } else {
        shoppingList.push(item)
    }

    renderList();
    itemInput.value = "";
}

function removeLastItem() {
    shoppingList.pop()
    renderList()
}

function renderList() {
    cartList.innerHTML = "";
    for (let i = 0; i < shoppingList.length; i++) {
        let listItem = document.createElement("LI");
        listItem.innerText = shoppingList[i].toUpperCase();
        cartList.appendChild(listItem);
    }
}

function displayList() {
    console.log(shoppingList)
}

function filterItems() {
    let result = shoppingList.filter((item) => item.length >= 5);
    console.log(result)
}