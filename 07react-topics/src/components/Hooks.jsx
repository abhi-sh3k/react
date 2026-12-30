import { useEffect, useState } from "react"

function Hooks() {
    //  useEffect() is a React Hook used to perform side effects in a component.

    // Side effects are tasks that happen outside the normal rendering process, such as:
    // - Fetching data from an API.
    // - Updating the document title.
    // - Setting timers.
    // - Adding event listeners.

    // There are three common ways to use it.
    // A. Run after every render
    useEffect(() => {
        console.log("Component rendered");
    });
    // No dependency array means it runs after every render.

    // B. Run only after the first render
    useEffect(() => {
        console.log("Component mounted");
    }, []);
    // An empty dependency array means it runs only after the first render.
    
    // C. Run when specific values change
    const [count, setCount] = useState(0);
    useEffect(() => {
        console.log("Count updated");
    }, [count]);
    // The dependency array contains the values that, when changed, will trigger the effect.

    return (
        <div>
            <h1>React Hooks </h1>
            <p>Count: {count}</p>
            <button onClick={() => setCount(count + 1)}>Increment</button>
        </div>
    )
}

export default Hooks
