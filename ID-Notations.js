// --- Task 1: Create the Order System ---
const drinks = ["Latte", "Tea", "Espresso"];
const pastries = ["Croissant", "Muffin", "Bagel"];

// --- Task 2: Log Number of Items ---
console.log("Total number of drinks:", drinks.length);
console.log("Total number of pastries:", pastries.length);

// --- Task 3: Access Orders Using Bracket Notation ---
// Logging three different combinations
console.log("Combination 1:", drinks[0], "&", pastries[2]); // Latte & Bagel
console.log("Combination 2:", drinks[1], "&", pastries[1]); // Tea & Muffin
console.log("Combination 3:", drinks[2], "&", pastries[0]); // Espresso & Croissant

// --- Task 4: Access Orders Dynamically with Variables ---
let drinkIndex = 1;
let pastryIndex = 0;
console.log("Dynamic Order Selection:", drinks[drinkIndex], "and", pastries[pastryIndex]);

// --- Task 5: Dynamic Loop ---
console.log("--- Current Drink Menu ---");
for (let i = 0; i < drinks.length; i++) {
    console.log(drinks[i]);
}

// --- Task 6: Add a New Order & Track Length ---
// Adding "Flat White" to the drinks array
drinks.push("Flat White");
console.log("Updated drink list length:", drinks.length);
console.log("Newest drink added:", drinks[drinks.length - 1]);
