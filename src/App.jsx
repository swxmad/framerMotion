import './App.css'
import HomePage from './pages/HomePage/HomePage'
import OrderPage from './pages/OrderPage/OrderPage'
import { Routes } from 'react-router-dom'
import { Route } from 'react-router-dom'

function App() {
  return (
    <>
      <Routes>
      <Route path="/" element={<HomePage/>}></Route>
      <Route path="/OrderPage" element={<OrderPage/>}></Route>
    </Routes>
    </>
  )
}

export default App
