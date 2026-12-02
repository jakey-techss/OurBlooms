import { Route, Routes } from "react-router"
import Home from "./pages/home/Home"
import Gallery from "./pages/gallery/Gallery"
import About from "./pages/about/About"
import CartProvider from "./components/cartContext/CartContext"
import { supabase } from './supabaseClient'
import Auth from "./pages/auth/Auth"
import SignUpContent from "./components/authContent/SignUpContent"
import signUpFlower from './assets/signUpFlower.png'

function App() {


  return (
    <>
      <CartProvider>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/about" element={<About />} />
          <Route path="/auth/signUp" element={<Auth content={<SignUpContent/>} image={signUpFlower} title={"Sign Up"}/>}/>
        </Routes>
      </CartProvider>
    </>
  )
}

export default App
