import { Link } from 'react-router-dom'

const Navbar = () => {
    const currentUserId = localStorage.getItem('currentUserId')

    return (
        <nav className="flex gap-5 p-4 bg-blue-500 text-white">
            <Link to="/">Home</Link>
            <Link to="/tasks">Tasks</Link>
            <Link to="/ai">AI Chat</Link>
            <Link to="/about">About</Link>
            <Link to="/service">Service</Link>
            <Link to="/chat">Chat</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/products">Products</Link>
            <Link to="/productDetails/1">Product Details</Link>
            <Link to="/login">Log in</Link>
            <Link to="/register">Register</Link>
            {currentUserId && (
                <span className="ml-auto rounded-full bg-white/20 px-3 py-1 text-sm" title={currentUserId}>
                    Your ID: {currentUserId}
                </span>
            )}
            
        </nav>
    )
}

export default Navbar