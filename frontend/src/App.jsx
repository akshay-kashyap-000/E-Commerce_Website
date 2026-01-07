
import { createBrowserRouter, BrowserRouter, RouterProvider } from 'react-router-dom';
import Home from './pages/Home.jsx';
import Navbar from './components/Navbar.jsx';
import Login from './pages/Login.jsx';
import Signup from './pages/Signup.jsx';
import Verify from './pages/Verify.jsx';
import VerifyEmail from './pages/VerifyEmail.jsx';
import Footer from './components/Footer.jsx';
import Profile from './pages/Profile.jsx';
import Products from './pages/Products.jsx';
import Cart from './pages/Cart.jsx';

const router = createBrowserRouter([
  {
    path:"/",
    element:<><Navbar/><Home/><Footer/></>
  },
  {
    path:"/signup",
    element:<><Signup/></>
  },
  {
    path:"/login",
    element:<><Login/></>
  },
  {
    path:"/verify",
    element:<><Verify/></>
  },
  {
    path:"/verify/:token",
    element:<><VerifyEmail/></>
  },
  {
    path:"/profile/:userId",
    element:<><Navbar/><Profile/></>
  },
  {
    path:"/products",
    element:<><Navbar/><Products/></>
  },
  {
    path:"/cart",
    element:<><Navbar/><Cart/></>
  },
])
const App = ()=>{
  return(
    <>
      <RouterProvider router={router}/>
    </>
  )
}

export default App;