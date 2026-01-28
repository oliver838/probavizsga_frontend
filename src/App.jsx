import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Home } from './pages/Home'
import { Route, RouterProvider, Routes } from 'react-router-dom'
import { Foods } from './pages/Foods'
import { Search } from './pages/Search'

function App() {

  return (
      <Routes>
        <Route path='/' element={<Home />}/>
        <Route path='/foodsByCateg/:id' element={<Foods />}/>
        
        <Route path='/foodsBySearch/:word' element={<Search />}/>
      </Routes>
  )
}

export default App
