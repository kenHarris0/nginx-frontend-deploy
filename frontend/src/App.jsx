import React from 'react'
import LandingPage from './pages/LandingPage'
import {Route,Routes} from 'react-router-dom'
import Nextpage from './pages/Nextpage'

const App = () => {
  return (
    <div>
      <Routes>
        <Route path='/' element={<LandingPage/>}/>
        <Route path='/nextpage' element={<Nextpage/>}/>
      </Routes>
      
    </div>
  )
}

export default App
