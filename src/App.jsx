import './App.css'

import {Routes, Route} from "react-router-dom"
import Home from './pages/Home'
import Articles from './pages/Articles'
import Projects from './pages/Projects'
import About from './pages/About'



function App() {
  return (
    <div className="m-0 p-0">
      <Routes>
        <Route path='/' element={<Home />}/>
        <Route path='/about' element={<About />}/>
        <Route path='/projects' element={<Projects />}/>
        <Route path='/articles' element={<Articles />}/>
      </Routes>
    </div>
  )
}

export default App
