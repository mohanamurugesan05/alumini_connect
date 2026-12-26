
import { useState } from 'react'
import { Link } from 'react-router-dom'
import './Register.css'

const currentYear = new Date().getFullYear()

function Register() {
  const [role, setRole] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [graduationYear, setGraduationYear] = useState('')
  const [proofFile, setProofFile] = useState(null)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  // Form Submit Validation
  const handleSubmit = (e) => {
    e.preventDefault()

    setError('')
    setSuccess('')

    // Password Match Validation
    if (password !== confirmPassword) {
      setError('Passwords do not match!')
      return
    }

    // Graduation Year Validation
    if (role === 'alumni') {
      const year = Number(graduationYear)

      if (
        !graduationYear ||
        !Number.isInteger(year) ||
        year < 1950 ||
        year > currentYear
      ) {
        setError(`Enter a valid graduation year (1950–${currentYear}).`)
        return
      }

      // Proof Upload Validation
      if (!proofFile) {
        setError('Please upload your alumni proof.')
        return
      }

      const allowedTypes = [
        'application/pdf',
        'image/jpeg',
        'image/png'
      ]

      const allowedExtensions = ['pdf', 'jpg', 'jpeg', 'png']
      const extension = proofFile.name.split('.').pop().toLowerCase()

      if (
        !allowedTypes.includes(proofFile.type) ||
        !allowedExtensions.includes(extension)
      ) {
        setError('Only PDF, JPG, JPEG and PNG files are allowed.')
        return
      }

      // Maximum File Size: 5 MB
      if (proofFile.size > 5 * 1024 * 1024) {
        setError('File size must not exceed 5 MB.')
        return
      }
    }

    setSuccess(
      'All validations passed! Backend registration is not connected yet.'
    )
  }

  return (
    <div className="register-page">
      <div className="register-card">
        <h1>Join AlumniConnect</h1>
        <p>Create your community account</p>

        <form onSubmit={handleSubmit}>
          <label>Register As</label>
          <select
            required
            value={role}
            onChange={(e) => {
              setRole(e.target.value)
              setGraduationYear('')
              setProofFile(null)
              setError('')
              setSuccess('')
            }}
          >
            <option value="">Select your category</option>
            <option value="alumni">Alumni</option>
            <option value="staff">Staff & HOD</option>
            <option value="coordinator">
              Club / Department Student Coordinator
            </option>
          </select>

          <label>Full Name</label>
          <input
            type="text"
            placeholder="Enter your full name"
            required
          />

          <label>
            {role === 'staff' ? 'College Email' : 'Email Address'}
          </label>
          <input
            type="email"
            placeholder="Enter your email"
            required
          />

          {/* Alumni Fields */}
          {role === 'alumni' && (
            <>
              <label>Department</label>
              <input
                type="text"
                placeholder="Enter your department"
                required
              />

              <label>Graduation Year</label>
              <input
                type="number"
                placeholder="Enter graduation year"
                min="1950"
                max={currentYear}
                value={graduationYear}
                onChange={(e) => setGraduationYear(e.target.value)}
                required
              />

              <label>Upload Alumni Proof</label>
              <input
                type="file"
                accept=".pdf,.jpg,.jpeg,.png"
                onChange={(e) => setProofFile(e.target.files[0] || null)}
                required
              />
              <small>Accepted: PDF, JPG, JPEG, PNG (Max 5 MB)</small>
            </>
          )}

          {/* Staff Fields */}
          {role === 'staff' && (
            <>
              <label>Department</label>
              <input
                type="text"
                placeholder="Enter your department"
                required
              />

              <label>Designation</label>
              <input
                type="text"
                placeholder="Enter your designation"
                required
              />
            </>
          )}

          {/* Coordinator Fields */}
          {role === 'coordinator' && (
            <>
              <label>Coordinator Type</label>
              <select required defaultValue="">
                <option value="" disabled>Select type</option>
                <option value="club">Club Coordinator</option>
                <option value="department">Department Coordinator</option>
              </select>

              <label>Assigned Club / Department</label>
              <input
                type="text"
                placeholder="Enter assigned club or department"
                required
              />
            </>
          )}

          {/* Password */}
          <label>Password</label>
          <input
            type="password"
            placeholder="Create password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value)
              setError('')
              setSuccess('')
            }}
            required
          />

          {/* Confirm Password */}
          <label>Confirm Password</label>
          <input
            type="password"
            placeholder="Confirm password"
            value={confirmPassword}
            onChange={(e) => {
              setConfirmPassword(e.target.value)
              setError('')
              setSuccess('')
            }}
            required
          />

          {confirmPassword && password !== confirmPassword && (
            <p style={{ color: 'red' }}>
              Passwords do not match!
            </p>
          )}

          {/* Error Message */}
          {error && (
            <p style={{ color: 'red' }}>
              {error}
            </p>
          )}

          {/* Success Message */}
          {success && (
            <p style={{ color: 'green' }}>
              {success}
            </p>
          )}

          <button type="submit">Create Account</button>
        </form>

        <p className="register-login">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  )
}

export default Register


