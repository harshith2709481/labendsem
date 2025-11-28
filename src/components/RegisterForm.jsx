import React, { useState } from 'react'
import useForm from '../hooks/useForm'

export default function RegisterForm() {
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  const { values, handleChange, handleSubmit, reset } = useForm(
    { name: '', email: '', password: '', confirm: '' },
    (vals) => {
      console.log('[RegisterForm] onSubmit callback', vals)
      if (vals.password !== vals.confirm) {
        console.log('[RegisterForm] validation failed: passwords do not match')
        setError('Passwords do not match')
        setMessage('')
        return
      }
      // simulate registration action
      setError('')
      setMessage('Registration successful (simulated)')
      reset({ name: '', email: '', password: '', confirm: '' })
      // clear the message after a short delay
      setTimeout(() => setMessage(''), 3000)
    }
  )

  return (
    <form onSubmit={handleSubmit} className="form-box">
      <h2>Student Registration</h2>
      <div className="field">
        <label>
          Name:
          <input name="name" value={values.name} onChange={handleChange} required />
        </label>
      </div>
      <div className="field">
        <label>
          Email:
          <input name="email" value={values.email} onChange={handleChange} type="email" required />
        </label>
      </div>
      <div className="field">
        <label>
          Password:
          <input name="password" value={values.password} onChange={handleChange} type="password" required />
        </label>
      </div>
      <div className="field">
        <label>
          Confirm:
          <input name="confirm" value={values.confirm} onChange={handleChange} type="password" required />
        </label>
      </div>
      {error && <div className="error">{error}</div>}
      {message && <div className="success">{message}</div>}
      <button type="submit">Register</button>
    </form>
  )
}
