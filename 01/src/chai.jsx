import { useState } from 'react'

function Chai() {
    const [counter, setCounter] = useState(0)

    const addValue = () => {
        if (counter < 20) {
            setCounter(counter + 1)
        }
    }

    const subtractValue = () => {
        if (counter > 0) {
            setCounter(counter - 1)
        }
    }

    return (
        <div>
            <h1 className='text-red-800'>Hello, Vite!</h1>
            <h2>Counter : {counter}</h2>        

            <br />
            <button type="button" onClick={addValue} className='bg-sky-500 hover:bg-sky-700 p-1 m-1 rounded text-white'>Add Value</button>
            <br />
            <button type="button" onClick={subtractValue} className='bg-sky-500 hover:bg-sky-700 p-1 m-1 rounded text-white'>Subtract Value</button>
        </div>
    )
}

export default Chai