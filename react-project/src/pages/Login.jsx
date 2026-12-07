import { useState } from 'react'
import { Link } from 'react-router-dom'
import API from '@/services/app'
import './Auth.css'

const Login = () => {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [message, setMessage] = useState('')
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [isSuccess, setIsSuccess] = useState(false)

    const handleSubmit = async (event) => {
        event.preventDefault()
        setMessage('')
        setIsSuccess(false)
        setIsSubmitting(true)

        try {
            const response = await API.post('/auth/login', { email, password })
            setMessage(response.data.msg || 'Login successful.')
            setIsSuccess(true)
            if (response.data.jwtToken) {
                localStorage.setItem('authToken', response.data.jwtToken)
            }
            if (response.data.user?.id) {
                localStorage.setItem('currentUserId', response.data.user.id)
                localStorage.setItem('currentUserName', response.data.user.name || '')
            }
        } catch (error) {
            setMessage(
                error.response?.data?.msg ||
                'Unable to log in. Check that the backend is running and try again.'
            )
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <main className="auth-page">
            <section className="auth-form-container" aria-labelledby="login-title">
                <h1 className="auth-title" id="login-title">Log in</h1>
                <p className="auth-description">Log in to manage your tasks.</p>

                <form className="auth-form" onSubmit={handleSubmit}>
                    <div className="auth-field">
                        <label htmlFor="login-email">Email</label>
                        <input
                            id="login-email"
                            type="email"
                            autoComplete="email"
                            value={email}
                            onChange={(event) => setEmail(event.target.value)}
                            required
                        />
                    </div>

                    <div className="auth-field">
                        <label htmlFor="login-password">Password</label>
                        <input
                            id="login-password"
                            type="password"
                            autoComplete="current-password"
                            value={password}
                            onChange={(event) => setPassword(event.target.value)}
                            required
                        />
                    </div>

                    {message && (
                        <p
                            className={`auth-message${isSuccess ? ' auth-message-success' : ''}`}
                            role="status"
                        >
                            {message}
                        </p>
                    )}

                    <button className="auth-submit" type="submit" disabled={isSubmitting}>
                        {isSubmitting ? 'Logging in...' : 'Log in'}
                    </button>
                </form>

                <p className="auth-switch">
                    Don&apos;t have an account? <Link to="/register">Register</Link>
                </p>
            </section>
        </main>
    )
}

export default Login
