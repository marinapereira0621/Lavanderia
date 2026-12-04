import { Navigate, Outlet } from 'react-router-dom'

function RotaProtegida({ sessao, carregando }) {

    if (carregando) {
        return <p>Carregando sistema...</p>
    }

    if (!sessao) {
        return <Navigate to="/" />
    }

    return <Outlet />
}

export default RotaProtegida