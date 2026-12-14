const shoppingList = [] // This is where all of my items will go.

function addItem(item) { // This function is adding items to my shopping list.
    shoppingList.push(item); // This is adding items specifically to the end of my array
}

function removeLastItem() { // This function is removing items from my shopping list
    shoppingList.pop(); // This is removing items specifically from the end of my array
}

function displayList() { // This function is displaying items from my shopping list
    console.log(shoppingList) // This is printing items that are in my array.
}

addItem("tuna"); // adds a item in this format [ "tuna" ]
displayList(); // [ "tuna" ]