import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import BaiTap1 from './components/BaiTap1'
import BaiTap2 from './components/BaiTap2'
import BaiTap3 from './components/BaiTap3'
import BaiTap4 from './components/BaiTap4'
import BaiTap5 from './components/BaiTap5'
import BaiTap6 from './components/BaiTap6'
import BaiTap8 from './components/BaiTap8'
import BaiTap9 from './components/BaiTap9'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BaiTap1 />
      <BaiTap2 />
      <BaiTap3 />
      <BaiTap4 />
      <BaiTap5 />
      <BaiTap6 />
      <BaiTap8 />
      <BaiTap9 />
    </>
  )
}

export default App
