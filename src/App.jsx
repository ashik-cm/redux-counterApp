import './App.css'
import Counter from './components/Counter'

function App() {

  return (
    <>
      <h1 className="mt-5 text-center">Counter <span className='text-warning'>App</span></h1>
      <div style={{minHeight:'70vh'}} className="d-flex justify-content-center align-items-center w-100">
        <Counter/>
      </div>
      <p className='text-center mt-3' style={{fontSize:'10px',color:'grey'}}>Powered by Redux</p>
    </>
  )
}

export default App
