import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

import {
    Users,
    ClipboardList,
    Shirt,
    Plus,
    ArrowRight,
    Droplets,
    Sparkles
} from 'lucide-react'

import { supabase } from '../supabase'
import PaginaLayout from '../component/PaginaLayout'

function Dashboard() {

    const [clientes, setClientes] = useState(0)
    const [pedidos, setPedidos] = useState(0)
    const [servicos, setServicos] = useState(0)
    const [recentes, setRecentes] = useState([])

    useEffect(() => {
        buscarDados()
    }, [])

    async function buscarDados() {

        const { data: listaClientes } = await supabase
            .from('clientes')
            .select('id')

        const { data: listaPedidos } = await supabase
            .from('pedidos')
            .select('id, status, created_at, clientes(nome)')
            .order('created_at', { ascending: false })

        const { data: listaServicos } = await supabase
            .from('servicos')
            .select('id')

        setClientes(listaClientes?.length || 0)
        setPedidos(listaPedidos?.length || 0)
        setServicos(listaServicos?.length || 0)
        setRecentes(listaPedidos?.slice(0, 4) || [])
    }

    return (

        <PaginaLayout>

            <div className="pagina-dashboard">

                <div className="pagina-topo">

                    <div>
                        <span className="subtitulo">VISÃO GERAL</span>

                        <h1>Olá! Bem-vindo à LavaBem.</h1>

                        <p>
                            Acompanhe a movimentação da sua lavanderia.
                        </p>
                    </div>

                    <Link to="/pedidos" className="botao-link">
                        <Plus size={18} />
                        Novo pedido
                    </Link>

                </div>

                <div className="cards-dashboard">

                    <div className="card-dashboard">
                        <div className="card-icone azul">
                            <Users size={25} />
                        </div>

                        <span>Total de clientes</span>
                        <h2>{clientes}</h2>
                        <small>Clientes cadastrados</small>
                    </div>

                    <div className="card-dashboard">
                        <div className="card-icone roxo">
                            <ClipboardList size={25} />
                        </div>

                        <span>Total de pedidos</span>
                        <h2>{pedidos}</h2>
                        <small>Pedidos registrados</small>
                    </div>

                    <div className="card-dashboard">
                        <div className="card-icone verde">
                            <Shirt size={25} />
                        </div>

                        <span>Tipos de lavagem</span>
                        <h2>{servicos}</h2>
                        <small>Serviços disponíveis</small>
                    </div>

                </div>

                <div className="dashboard-banner">

                    <div>
                        <span>QUALIDADE E ORGANIZAÇÃO</span>

                        <h2>Cuidar das roupas ficou mais fácil!</h2>

                        <p>
                            Gerencie seus clientes, organize os pedidos
                            e acompanhe os serviços da lavanderia.
                        </p>

                        <Link to="/clientes">
                            Gerenciar clientes
                            <ArrowRight size={17} />
                        </Link>
                    </div>

                    <div className="banner-desenho">
                        <Droplets size={80} />
                        <Sparkles size={30} />
                    </div>

                </div>

                <div className="dashboard-recentes">

                    <div className="recentes-topo">
                        <div>
                            <h2>Pedidos recentes</h2>
                            <p>Últimos pedidos registrados</p>
                        </div>

                        <Link to="/pedidos">
                            Ver pedidos <ArrowRight size={15} />
                        </Link>
                    </div>

                    {recentes.length === 0 ? (

                        <p className="mensagem-vazia">
                            Nenhum pedido cadastrado ainda.
                        </p>

                    ) : (

                        recentes.map((pedido) => (

                            <div className="pedido-recente" key={pedido.id}>

                                <div className="pedido-icone">
                                    <Shirt size={20} />
                                </div>

                                <div className="pedido-info">
                                    <strong>
                                        Pedido #{pedido.id}
                                    </strong>

                                    <span>
                                        {pedido.clientes?.nome || 'Cliente'}
                                    </span>
                                </div>

                                <span className="status-pedido">
                                    {pedido.status}
                                </span>

                            </div>

                        ))

                    )}

                </div>

            </div>

        </PaginaLayout>
    )
}

export default Dashboard