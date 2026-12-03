import { useState } from 'react'
import { Link } from 'react-router-dom'
import API from '@/services/app'
import './Auth.css'

const Register = () => {
    const [name, setName] = useState('')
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
            const response = await API.post('/auth/register', { name, email, password })
            setMessage(response.data.msg || 'Registration successful. You can now log in.')
            setIsSuccess(true)
            setName('')
            setEmail('')
            setPassword('')
        } catch (error) {
            setMessage(
                error.response?.data?.msg ||
                'Unable to register. Check that the backend is running and try again.'
            )
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <main className="auth-page">
            <section className="auth-form-container" aria-labelledby="register-title">
                <h1 className="auth-title" id="register-title">Create an account</h1>
                <p className="auth-description">Register to manage your tasks.</p>

                <form className="auth-form" onSubmit={handleSubmit}>
                    <div className="auth-field">
                        <label htmlFor="register-name">Name</label>
                        <input
                            id="register-name"
                            type="text"
                            autoComplete="name"
                            placeholder="Your name"
                            value={name}
                            onChange={(event) => setName(event.target.value)}
                            required
                            minLength={3}
                        />
                    </div>

                    <div className="auth-field">
                        <label htmlFor="register-email">Email</label>
                        <input
                            id="register-email"
                            type="email"
                            autoComplete="email"
                            placeholder="you@example.com"
                            value={email}
                            onChange={(event) => setEmail(event.target.value)}
                            required
                        />
                    </div>

                    <div className="auth-field">
                        <label htmlFor="register-password">Password</label>
                        <input
                            id="register-password"
                            type="password"
                            autoComplete="new-password"
                            placeholder="At least 8 characters"
                            value={password}
                            onChange={(event) => setPassword(event.target.value)}
                            required
                            minLength={8}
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
                        {isSubmitting ? 'Registering...' : 'Register'}
                    </button>
                </form>

                <p className="auth-switch">
                    Already have an account? <Link to="/login">Log in</Link>
                </p>
            </section>
        </main>
    )
}

export default Register
