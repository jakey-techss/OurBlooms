import { Route, Routes } from "react-router"
import Home from "./pages/home/Home"
import Gallery from "./pages/gallery/Gallery"
import About from "./pages/about/About"
import CartProvider from "./components/cartContext/CartContext"
import { supabase } from './supabaseClient'
import Auth from "./pages/auth/Auth"
import SignUpContent from "./components/authContent/SignUpContent"
import signUpFlower from './assets/signUpFlower.png'
import loginFlower from './assets/loginFlower.png'
import FPFlower from './assets/forgotPasswordFlower.png'
import LoginContent from "./components/authContent/LoginContent"
import ForgotPassword from "./components/authContent/ForgotPassword"
import { UserProvider } from "./services/UserContext"
import ResetPassword from "./components/authContent/ResetPassword"

function App() {

  return (
    <>
      <UserProvider>
        <CartProvider>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/about" element={<About />} />
            <Route path="/auth/signUp" element={<Auth content={<SignUpContent />} image={signUpFlower} title={"Sign Up"} />} />
            <Route path="/auth/login" element={<Auth content={<LoginContent />} image={loginFlower} title={"Log In"} />} />
            <Route path="/auth/forgotPassword" element={<Auth content={<ForgotPassword />} image={FPFlower} title={"Reset Password"} />} />
            <Route path="/auth/newPassword" element={<Auth content={<LoginContent />} image={loginFlower} title={"Log In"} />} />
          </Routes>
        </CartProvider>
      </UserProvider>
    </>
  )
}

export default App
