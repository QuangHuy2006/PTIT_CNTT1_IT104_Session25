import { Routes, Route } from 'react-router-dom'
import './App.css'
import Homepage from './pages/Homepage'
import Contact from './pages/Contact'
import LoginPage from './pages/Login'
import RegisterPage from './pages/Register'
import Notfound from './pages/Notfound'
import Home from "./pages/Home"
import Product from "./pages/Product"
import Detail from "./pages/Detail"
import CustomLink from './pages/CustomLink'
import UserDetail from './components/UserDetail'
import UserList from './components/UserList'
function App() {
  return (
    <>
    <Routes>
      <Route path="/home-page" element={<Homepage/>}/>
      <Route path="/contact" element={<Contact/>}/>
      <Route path="/login" element={<LoginPage/>}/>
      <Route path="/register" element={<RegisterPage/>}/>
      <Route path="*" element={<Notfound/>}/>
      <Route path="/home" element={<Home/>}/>
      <Route path="/product" element={<Product/>}/>
      <Route path="/detail" element={<Detail/>}/>
      <Route path="/customLink" element={<CustomLink/>}/>
      <Route path="/userDetail/:userId" element={<UserDetail/>}/>
      <Route path="/userList" element={<UserList/>}/>
    </Routes>
    </>
  )
}

export default App
