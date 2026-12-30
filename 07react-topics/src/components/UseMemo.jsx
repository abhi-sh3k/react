import { useMemo, useState } from "react";

export default function UseMemo() {
    const [count, setCount] = useState(0);
    const [number, setNumber] = useState(0);

    function updateCount(count) {
        console.log("In update count function");
        return setCount(pre => pre + 1);
    }

    function updateNumber(number) {
        console.log("In update number function");
        return setNumber(prev => prev + 1);
    }

    const cal = useMemo(() => {
        console.log("called the calculation function");
        
        return number * 10;
    }, [number])

    return (
        <>
            <p>Count : {count}</p>
            <p>Number : {number}</p>
            <p>Result : {cal}</p>
            <div className="flex flex-wrap gap-3">
                <button onClick={()=>updateCount()} className="bg-orange-300 p-1 rounded-md hover:bg-orange-400 hover:cursor-pointer">Update Count</button>
                <button onClick={()=>updateNumber()} className="bg-orange-300 p-1 rounded-md hover:bg-orange-400 hover:cursor-pointer">Update Number</button>
            </div>
        </>
    )
}