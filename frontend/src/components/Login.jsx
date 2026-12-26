
import { useState } from 'react'
import { Link } from 'react-router-dom'
import collegeLogo from '../assets/college-logo.jpeg'
import './Login.css'

function Login() {
  const [showPassword, setShowPassword] = useState(false)
  const [role, setRole] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('Login authentication will be connected to Django backend.')
  }

  return (
    <div className="login-page">

      {/* Left Branding Section */}
      <section className="login-brand">

        <img
          className="college-logo"
          src={collegeLogo}
          alt="Sri Ramakrishna College of Arts & Science for Women logo"
        />

        <h2>[Your College Name]</h2>
        <p className="college-location">
          [College Location]
        </p>

        <div className="brand-content">
          <span className="welcome-label">WELCOME TO</span>

          <h1>Alumni College Project</h1>

          <h3>
            Connecting Alumni, Building Relationships,
            Creating Opportunities.
          </h3>

          <p>
            A dedicated platform that brings alumni and
            their institution together through professional
            networking, communication, business collaboration
            and alumni-related activities.
          </p>
        </div>

        <div className="college-details">
          <p>📍 [College Address]</p>
          <p>✉ [College Contact Email]</p>
          <p>🌐 [College Website]</p>
        </div>

      </section>

      {/* Right Login Section */}
      <section className="login-form-section">

        <div className="login-card">

          <div className="login-heading">
            <span className="login-tag">ALUMNI PORTAL</span>
            <h1>Welcome Back!</h1>
            <p>Sign in to continue to your account.</p>
          </div>

          <form onSubmit={handleSubmit}>

            <div className="form-group">
              <label htmlFor="role">Sign in as</label>
              <select
                id="role"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                required
              >
                <option value="">Select your role</option>
                <option value="alumni">Alumni</option>
                <option value="staff_coordinator">Staff Coordinator</option>
                <option value="hod">HOD</option>
                <option value="principal">Principal</option>
                <option value="admin">Admin</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address</label>

              <input
                id="email"
                type="email"
                placeholder="Enter your registered email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>

              <div className="password-wrapper">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />

                <button
                  type="button"
                  className="toggle-password"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            <div className="login-options">

              <label className="remember-option">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                Remember Me
              </label>

              <Link to="/forgot-password">
                Forgot Password?
              </Link>

            </div>

            {error && (
              <p className="login-error">{error}</p>
            )}

            <button type="submit" className="login-button">
              Login to Your Account
            </button>

          </form>

          <div className="register-section">
            <p>Don't have an account?</p>
            <Link to="/register">Register Here</Link>
          </div>

          <div className="login-footer">
            Secure Access | Alumni College Project
          </div>

        </div>

      </section>

    </div>
  )
}

export default Login
