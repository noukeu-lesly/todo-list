import {userState} from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Todo from "./pages/Todo"
import {BrowserRouter as Router, Routes,Route} from 'react-router-dom'
import Page2 from './pages/Page2'
import Detail from './pages/Detail'
function App() {
  // const [count, setCount] = useState(0)
  // let i = 0

  return (
    <>
      <Router>
        <Routes>
          <Route path="/"element={<Todo></Todo>}></Route>
          <Route path="/page2" element={<Page2></Page2>}></Route>
          <Route path="/detail/:id" element = {<Detail></Detail>}></Route>
        </Routes>
      </Router>
    </>
  )
}

export default App
