import Layout from './components/Layout'
import {Routes, Route } from "react-router";
import Home from './pages/Home.jsx'
import User from './pages/User.jsx'
import Admin from './pages/Admin.jsx'
import UserProfile from './pages/UserProfile.jsx'
import CartDetails from './pages/CartDetails.jsx'


function App() {

  return (
    <>
      <Routes>
        <Route path='/' element={<Layout />}>
          <Route index element={<Home />} />
          <Route path='user' element={<User />} />
          <Route path='admin/:id' element={<Admin />} />
          <Route path='userprofile/:id' element={<UserProfile />} />
          <Route path='cart' element={<CartDetails />} />
        </Route>
      </Routes>
      
    </>
  )
}

export default App
