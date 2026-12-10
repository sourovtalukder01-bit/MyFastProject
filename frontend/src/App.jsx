import React from 'react'
import { AuthProvider } from './context/AuthContext'

function App() {
  return (
    <AuthProvider>
      <h1>Hello world</h1>
    </AuthProvider>
  )
}

export default App