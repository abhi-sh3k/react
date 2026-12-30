import { useState  } from "react";

function useCounter() {
    const [count, setCount] = useState(0);

    const increment = () => {
        return setCount(prev => prev + 1);
    }

    const decrement = () => {
        return setCount(prev => prev - 1);
    }

    return { count, increment, decrement };
}

export default useCounter;