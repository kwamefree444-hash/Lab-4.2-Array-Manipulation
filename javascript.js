const shoppingList = [] // This is where all of my items will go.

function addItem(item) { // This function is adding items to my shopping list.
    if (!shoppingList.includes(item)) // Checks if the item is NOT on the shopping list already and add it if it isn't.
    shoppingList.push(item); // This is adding items specifically to the end of my array
}

function removeLastItem() { // This function is removing items from my shopping list
    shoppingList.pop(); // This is removing items specifically from the end of my array
}

function displayList() { // This function is displaying items from my shopping list
    console.log(shoppingList) // This is printing items that are in my array.
}

function filterItems(searchTerm) { // This function is filtering items from my shopping list.
    return shoppingList.filter((item) => { // Returns the filtered shopping list
        return item.toLowerCase().includes(searchTerm.toLowerCase()); // Converts the search term to lowercase before it checks whether the lowercase item contains the lowercase search term.
    });
}


addItem("tuna"); // adds a item in this format [ "tuna" ]
displayList(); // [ "tuna" ]

addItem("Tuna");
addItem("Tuna salad");
addItem("bread");


displayList();                      
console.log(filterItems("tuna"));   
console.log(filterItems("BREAD"));  
