import { useEffect, useState } from 'react'

import {
    BrowserRouter,
    Routes,
    Route,
    Navigate
} from 'react-router-dom'

import { supabase } from './supabase'

import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Servicos from './pages/Servicos'
import Clientes from './pages/Clientes'
import Pedidos from './pages/Pedidos'

import RotaProtegida from './component/RotaProtegida'

import './App.css'

function App() {

    const [sessao, setSessao] = useState(null)
    const [carregando, setCarregando] = useState(true)

    useEffect(() => {

        let ativo = true

        async function verificarSessao() {

            const { data } = await supabase.auth.getSession()

            if (ativo) {
                setSessao(data.session)
                setCarregando(false)
            }
        }

        verificarSessao()

        const { data: listener } = supabase.auth.onAuthStateChange(
            (_evento, sessaoAtual) => {

                if (ativo) {
                    setSessao(sessaoAtual)
                    setCarregando(false)
                }

            }
        )

        return () => {
            ativo = false
            listener.subscription.unsubscribe()
        }

    }, [])

    if (carregando) {
        return <p>Carregando sistema...</p>
    }

    return (

        <BrowserRouter>

            <Routes>

                <Route
                    path="/"
                    element={
                        sessao
                            ? <Navigate to="/dashboard" />
                            : <Login />
                    }
                />

                <Route element={
                    <RotaProtegida
                        sessao={sessao}
                        carregando={carregando}
                    />
                }>

                    <Route
                        path="/dashboard"
                        element={<Dashboard />}
                    />

                    <Route
                        path="/servicos"
                        element={<Servicos />}
                    />

                    <Route
                        path="/clientes"
                        element={<Clientes />}
                    />

                    <Route
                        path="/pedidos"
                        element={<Pedidos />}
                    />

                </Route>

                <Route
                    path="*"
                    element={
                        <Navigate to={sessao ? '/dashboard' : '/'} />
                    }
                />

            </Routes>

        </BrowserRouter>
    )
}

export default App