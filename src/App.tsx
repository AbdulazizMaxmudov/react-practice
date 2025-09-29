import './App.css'
import ReactMemoExamples from './components/hooks/ReactMemoExamples'
import UseCallbackExamples from './components/hooks/UseCallbackExamples';
import UseContextExamples from './components/hooks/UseContextExample'
import UseEffectExamples from './components/hooks/UseEffectExample'
import UseMemoExamples from './components/hooks/UseMemoExamples'
import UseReducerExamples from './components/hooks/UseReducerExample'
import UseStateExamples from './components/hooks/UseStateExamples'

function App() {

  return (
    <>
    <h1>HOOKS</h1>
    <h2>1 - useState hook</h2>
    <UseStateExamples/>

    <h2>2 - useEffect hook</h2>
    <UseEffectExamples/>

    <h2>3 - useContext hook</h2>
    <UseContextExamples/>

    <h2>4 - useReducer hook</h2>
    <UseReducerExamples/>

    <h2>5 - UseMemo hook</h2>
    <UseMemoExamples/>

    <h2>6 - React Memo hook</h2>
    <ReactMemoExamples/>

    <h2>7 - UseCallback hook</h2>
    <UseCallbackExamples/>

    <h2>8 - UseRef hook</h2>
    <UseEffectExamples />
    </>
  )
}

export default App
