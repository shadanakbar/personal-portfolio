import React from 'react'
import Home from './pages/Home'
import bg from './assets/BG.png'

const App = () => {
  return (
    <div className='bg-[url(assets/BG.png)] bg-cover bg-center'>
      <Home />
    </div>
  )
}

export default App