import Variables from "./components/Variables"
import Hooks from "./components/Hooks"
import Navbar from "./components/Navbar"
import { ThemeProvider } from "./components/ThemeContext";
import Content from "./components/Content";
import CounterUsingReducer from "./components/CounterUsingReducer";
import CounterComponent from "./components/CounterComponent";
import UseMemo from "./components/UseMemo";

function App() {


    return (
        <>
            <div className="flex flex-col gap-2 flex-wrap justify-content items-center p-5">
                <h1>Hooks</h1>
                <br />
                <h2>Use Context - used to pass props and avoid prop drilling</h2>
                <ThemeProvider>
                    <Navbar />
                    <Content />
                </ThemeProvider>
                <br />
                <h2>Use Reducer - used for state management with complex logic</h2>
                <CounterUsingReducer />
                <br />
                <h2>Counter component using custom hook to reuse the logic in its own state management</h2>
                <CounterComponent />
                <CounterComponent />
                <br />
                <h2>Use Memo - It is used to remember results across re-renders and re-evaluate only when dependency changes</h2>
                <UseMemo />
            </div>
        </>
    )
}

export default App
