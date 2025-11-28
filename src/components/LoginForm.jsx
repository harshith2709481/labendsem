import React, { useState } from 'react'
import useForm from '../hooks/useForm'

export default function LoginForm() {
  const [notice, setNotice] = useState('')

  const { values, handleChange, handleSubmit, reset } = useForm(
    { email: '', password: '' },
    (vals) => {
      console.log('[LoginForm] onSubmit callback', vals)
      // simulate login action
      setNotice('Login successful (simulated)')
      reset({ email: '', password: '' })
      setTimeout(() => setNotice(''), 2500)
    }
  )

  return (
    <form onSubmit={handleSubmit} className="form-box">
      <h2>Student Login</h2>
      <div className="field">
        <label>
          Email:
          <input
            name="email"
            value={values.email}
            onChange={handleChange}
            type="email"
            required
          />
        </label>
      </div>
      <div className="field">
        <label>
          Password:
          <input
            name="password"
            value={values.password}
            onChange={handleChange}
            type="password"
            required
          />
        </label>
      </div>
      {notice && <div className="success">{notice}</div>}
      <button type="submit">Login</button>
    </form>
  )
}
