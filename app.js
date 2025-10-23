// Create the Menu Object
const menu = {
    // Private properties with underscore prefix
    _meal: '',
    _price: 0,
    
    // Setter for meal with type checking
    set meal(mealToCheck) {
        if (typeof mealToCheck === 'string') {
            this._meal = mealToCheck;
        }
    },
    
    // Setter for price with type checking
    set price(priceToCheck) {
        if (typeof priceToCheck === 'number') {
            this._price = priceToCheck;
        }
    },
    
    // Getter for today's special
    get todaysSpecial() {
        if (this._meal && this._price) {
            return `Today's Special is ${this._meal} for $${this._price}!`;
        } else {
            return 'Meal or price was not set correctly!';
        }
    }
};

// Test direct manipulation (should not work properly)
menu._meal = 42; // This should not work as expected
menu._price = 'ten'; // This should not work as expected
console.log('Direct manipulation test:', menu);

// Use setters to properly set values
menu.meal = 'Spaghetti';
menu.price = 5;

// Get today's special using the getter
console.log(menu.todaysSpecial);
