import React from 'react'

const ArrowFunctions = () => {
    // An arrow function is a shorter way to write a JavaScript function.

    // First, let's look at a normal function.
    function add(a, b) {
        return a + b;
    }

    console.log(add(10, 20));
    // Now let's write the same function using an arrow function.
    const add = (a, b) => {
        return a + b;
    };

    console.log(add(10, 20));

    // Arrow functions are especially useful when working with React components.
    // They allow us to write cleaner and more concise code.

    return (
        <div>

        </div>
    )
}

export default ArrowFunctions
