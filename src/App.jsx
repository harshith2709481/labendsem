import React from 'react'
import './App.css'
import LoginForm from './components/LoginForm'
import RegisterForm from './components/RegisterForm'

function App() {
  return (
    <div className="forms-container">
      <LoginForm />
      <RegisterForm />
    </div>
  )
}

export default App
