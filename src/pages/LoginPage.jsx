import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { LoginForm } from '../components/LoginForm'
import { useAuth } from '../context/AuthContext'

export function LoginPage() {
  const { autenticado } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    if (autenticado) {
      navigate('/dashboard')
    }
  }, [autenticado, navigate])

  return <LoginForm />
}
