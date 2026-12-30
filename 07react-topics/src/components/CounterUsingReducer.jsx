import { useReducer } from 'react';

export default function CounterUsingReducer() {
    const countReducer = function (count, action) {
        if (action.type === 'increment') 
            return count + 1;
        else if (action.type === 'decrement')
            return count - 1;
        else if (action.type === 'double') 
            return count * 2;
        else if (action.type === 'half') 
            return count / 2;
        else if (action.type === 'reset')
            return 0
        else 
            return count;
    }

    const [count, dispatch] = useReducer(countReducer, 0);
    return <>
        <h1>Count : {count}</h1>
        <p>Change the counter value</p>
        <div className='flex flex-wrap gap-2 text-white'>
            <button className='bg-blue-300 rounded-lg p-1 hover:bg-blue-400 hover:cursor-pointer' onClick={() => dispatch({type: "increment"})}>Increase</button>
            <button className='bg-blue-300 rounded-lg p-1 hover:bg-blue-400 hover:cursor-pointer' onClick={() => dispatch({type: "decrement"})}>Decrement</button>
            <button className='bg-blue-300 rounded-lg p-1 hover:bg-blue-400 hover:cursor-pointer' onClick={() => dispatch({type: "double"})}>Double</button>
            <button className='bg-blue-300 rounded-lg p-1 hover:bg-blue-400 hover:cursor-pointer' onClick={() => dispatch({type: "half"})}>Half</button>
            <button className='bg-blue-300 rounded-lg p-1 hover:bg-blue-400 hover:cursor-pointer' onClick={() => dispatch({type: "reset"})}>Reset</button>
        </div>
    </>
}