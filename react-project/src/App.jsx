import { Route, Routes } from "react-router-dom"
import Home from "./pages/Home"
import About from "./pages/About"
import Service from "./pages/Service"
import Contact from "./pages/Contact"
import Navbar from './components/ui/Navbar'
import Products from "./pages/Products"
import ProductDetails from "./pages/ProductDetails"
import Task from "./pages/Task"
import Login from "./pages/Login"
import Register from "./pages/Register"
import AIChat from "./pages/AIChat"
import Chat from "./components/Chat"

const App = () => {
  return (
    <div className="app-shell">
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/service" element={<Service />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/task" element={<Task />} />
        <Route path="/chat" element={<Chat />} />
        <Route path="/login" element={<Login />} />
        <Route path="/ai" element={<AIChat />} />
        <Route path="/register" element={<Register />} />
        <Route path="/products" element={<Products />} />
        <Route path="/productDetails/:id" element={<ProductDetails />} />
      </Routes>
    </div>
  )
}

export default App