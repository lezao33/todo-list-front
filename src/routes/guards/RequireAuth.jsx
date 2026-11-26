import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

function RequireAuth() {
const { autenticado, carregando } = useAuth()

  if (carregando) {
    return <div>Carregando...</div>
  }

 
  if (!autenticado) {
    return <Navigate to="/login" replace />
  }

  return <Outlet />
}

export { RequireAuth }