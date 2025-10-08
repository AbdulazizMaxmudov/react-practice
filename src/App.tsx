import AxiosExample from "./components/AxiosExample"
import FetchExample from "./components/FetchExample"
import ReactQueryExample from "./components/ReactQueryExample"

function App() {

  return (
    <>
      <div style={{ padding: '20px' }}>
      <h1>API Calls Examples</h1>
      
      <div style={{ display: 'grid', gap: '20px', marginTop: '20px' }}>
        <FetchExample />
        <AxiosExample />
        <ReactQueryExample />
      </div>
    </div>
    </>
  )
}

export default App
