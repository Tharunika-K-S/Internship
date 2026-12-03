
import { Routes, Route } from 'react-router-dom'

import Navbar from './components/ui/Navbar'

import Home from './pages/Home'
import About from './pages/About'
import Service from './pages/Service'
import Contact from './pages/Contact'
import Products from './pages/Products'
import ProductDetails from './pages/ProductDetails'
import Task from './pages/Task'
import Login from './pages/Login'
import AIChat from './pages/AIChat'
import Register from './pages/Register'
const App = () => {

    return (
        <>
            <Navbar />

            <Routes>

                <Route path="/" element={<Home />} />

                <Route path="/about" element={<About />} />

                <Route path="/service" element={<Service />} />

                <Route path="/contact" element={<Contact />} />

                <Route path="/products" element={<Products />} />

                <Route
                    path="/productDetails/:id"
                    element={<ProductDetails />}
                />

                <Route path="/tasks" element={<Task />} />

                <Route path="/login" element={<Login />} />
                <Route path="/ai" element={<AIChat />} />

                <Route path="/register" element={<Register />} />

            </Routes>
        </>
    )
}

export default App
