import { NavLink, useNavigate } from 'react-router-dom'

import {
    LayoutDashboard,
    Users,
    Shirt,
    ClipboardList,
    LogOut
} from 'lucide-react'

import { supabase } from '../supabase'

function MenuLateral() {

    const navegar = useNavigate()

    async function sair() {

        await supabase.auth.signOut()

        navegar('/')
    }

    return (

        <aside className="menu-lateral">

            <div className="menu-titulo">
                MENU PRINCIPAL
            </div>

            <NavLink to="/dashboard">
                <LayoutDashboard size={19} />
                Dashboard
            </NavLink>

            <NavLink to="/servicos">
                <Shirt size={19} />
                Tipos de lavagem
            </NavLink>

            <NavLink to="/clientes">
                <Users size={19} />
                Clientes
            </NavLink>

            <NavLink to="/pedidos">
                <ClipboardList size={19} />
                Pedidos
            </NavLink>

            <div className="menu-rodape">

                <div className="menu-perfil">
                    <div className="perfil-icone">
                        <DropletsIcon />
                    </div>

                    <div>
                        <strong>LavaBem</strong>
                        <span>Gestão da lavanderia</span>
                    </div>
                </div>

                <button onClick={sair}>
                    <LogOut size={18} />
                    Sair do sistema
                </button>

            </div>

        </aside>
    )
}

function DropletsIcon() {
    return <Shirt size={19} />
}

export default MenuLateral