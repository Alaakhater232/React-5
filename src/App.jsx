
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Nav from './common/Nav'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import ProductDetails from './pages/ProductDetails'
import Login from './components/Form/Login'
import LoginAdvanced from './components/Form/loginAdvanced'
import PrivateRoute from './privateRoute'



function App() {


  return (
    <>
      <Nav />
      <Routes>
        <Route path='/login' element={<Login />} />
        <Route path='/loginadvanced' element={<LoginAdvanced />} />

        <Route element={<PrivateRoute />}>
          <Route path='/' element={<Home />} />
          <Route path='/details/:id' element={<ProductDetails />} />
        </Route>
        <Route path='*' element={<NotFound />} />
      </Routes>
    </>
  )
}

export default App
