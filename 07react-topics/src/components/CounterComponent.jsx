import useCounter from "./CustomHooks";

export default function CounterComponent() {
    const { count, increment, decrement } = useCounter();
    return (
        <>
            My Count : {count}

            <div className="flex flex-wrap gap-3">
                <button onClick={ () => increment() } className="bg-green-300 p-1 text-xs rounded-md text-white hover:bg-green-400 hover:cursor-pointer">Icrease</button>
                <button onClick={ () => decrement() } className="bg-green-300 p-1 text-xs rounded-md text-white hover:bg-green-400 hover:cursor-pointer">Decrease</button>
            </div>
        </>
    )
}