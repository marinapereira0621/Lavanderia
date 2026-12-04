import { useEffect, useState } from 'react'

import {
    Users,
    Plus,
    Pencil,
    Trash2,
    X,
    UserRound
} from 'lucide-react'

import { supabase } from '../supabase'
import PaginaLayout from '../component/PaginaLayout'
import CampoTexto from '../component/CampoTexto'
import Botao from '../component/Botao'

function Clientes() {

    const [clientes, setClientes] = useState([])

    const [id, setId] = useState(null)
    const [nome, setNome] = useState('')
    const [telefone, setTelefone] = useState('')
    const [email, setEmail] = useState('')
    const [endereco, setEndereco] = useState('')

    const [mensagem, setMensagem] = useState('')
    const [erro, setErro] = useState(false)
    const [carregando, setCarregando] = useState(true)
    const [salvando, setSalvando] = useState(false)

    useEffect(() => {
        buscarClientes()
    }, [])

    async function buscarClientes() {

        const { data, error } = await supabase
            .from('clientes')
            .select('*')
            .order('nome')

        if (error) {
            setErro(true)
            setMensagem('Erro ao carregar clientes: ' + error.message)
        } else {
            setClientes(data)
        }

        setCarregando(false)
    }

    function limparFormulario() {

        setId(null)
        setNome('')
        setTelefone('')
        setEmail('')
        setEndereco('')
        setMensagem('')
        setErro(false)
    }

    async function salvarCliente(e) {

        e.preventDefault()

        if (!nome.trim() || !telefone.trim() || !email.trim()) {
            setErro(true)
            setMensagem('Preencha nome, telefone e e-mail!')
            return
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
            setErro(true)
            setMensagem('Digite um e-mail válido!')
            return
        }

        setSalvando(true)
        setMensagem('')

        const dados = {
            nome: nome.trim(),
            telefone: telefone.trim(),
            email: email.trim(),
            endereco: endereco.trim()
        }

        let resultado

        if (id) {

            resultado = await supabase
                .from('clientes')
                .update(dados)
                .eq('id', id)

        } else {

            resultado = await supabase
                .from('clientes')
                .insert([dados])

        }

        setSalvando(false)

        if (resultado.error) {

            setErro(true)
            setMensagem('Erro ao salvar cliente: ' + resultado.error.message)

        } else {

            setErro(false)
            setMensagem(
                id
                    ? 'Cliente atualizado com sucesso!'
                    : 'Cliente cadastrado com sucesso!'
            )

            limparFormulario()
            await buscarClientes()
        }

        
        
    }
    function selecionarCliente(cliente) {

        setId(cliente.id)
        setNome(cliente.nome)
        setTelefone(cliente.telefone)
        setEmail(cliente.email)
        setEndereco(cliente.endereco || '')
        setMensagem('')
        setErro(false)

        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        })
    }

    async function excluirCliente(clienteId) {

        const confirmar = window.confirm(
            'Deseja realmente excluir este cliente?'
        )

        if (!confirmar) return

        const { error } = await supabase
            .from('clientes')
            .delete()
            .eq('id', clienteId)

        if (error) {
            setErro(true)
            setMensagem('Erro ao excluir: ' + error.message)
        } else {
            setErro(false)
            setMensagem('Cliente excluído com sucesso!')
            await buscarClientes()

            if (id === clienteId) {
                limparFormulario()
            }
        }
    }

    return (

        <PaginaLayout>

            <div className="pagina-clientes">

                <div className="pagina-topo">

                    <div>
                        <span className="subtitulo">CADASTRO E GESTÃO</span>

                        <h1>Clientes</h1>

                        <p>
                            Organize as informações dos clientes da lavanderia.
                        </p>
                    </div>

                </div>

                <div className="cartao-formulario">

                    <div className="titulo-cartao">
                        <div className="titulo-icone">
                            {id ? <Pencil size={22} /> : <Plus size={22} />}
                        </div>

                        <div>
                            <h2>{id ? 'Editar cliente' : 'Novo cliente'}</h2>

                            <p>
                                {id
                                    ? 'Atualize as informações do cliente.'
                                    : 'Preencha os dados para cadastrar um cliente.'}
                            </p>
                        </div>
                    </div>

                    <form onSubmit={salvarCliente}>

                        <div className="grade-formulario">

                            <CampoTexto
                                label="Nome completo *"
                                value={nome}
                                onChange={(e) => setNome(e.target.value)}
                                placeholder="Nome do cliente"
                            />

                            <CampoTexto
                                label="Telefone *"
                                tipo="tel"
                                value={telefone}
                                onChange={(e) => setTelefone(e.target.value)}
                                placeholder="(24) 99999-9999"
                            />

                            <CampoTexto
                                label="E-mail *"
                                tipo="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="cliente@email.com"
                            />

                            <CampoTexto
                                label="Endereço"
                                value={endereco}
                                onChange={(e) => setEndereco(e.target.value)}
                                placeholder="Rua, número e bairro"
                            />

                        </div>

                        {mensagem && (
                            <div className={erro ? 'alerta-erro' : 'alerta-sucesso'}>
                                {mensagem}
                            </div>
                        )}

                        <div className="botoes-formulario">

                            <Botao tipo="submit" disabled={salvando}>
                                {salvando
                                    ? 'Salvando...'
                                    : id
                                        ? 'Salvar alterações'
                                        : 'Cadastrar cliente'}
                            </Botao>

                            {id && (
                                <Botao cor="cinza" onClick={limparFormulario}>
                                    <X size={17} />
                                    Cancelar edição
                                </Botao>
                            )}

                        </div>

                    </form>

                </div>

                <div className="cartao-listagem">

                    <div className="titulo-cartao">
                        <div className="titulo-icone">
                            <Users size={22} />
                        </div>

                        <div>
                            <h2>Clientes cadastrados</h2>
                            <p>{clientes.length} clientes encontrados</p>
                        </div>
                    </div>

                    {carregando ? (

                        <p>Carregando clientes...</p>

                    ) : (

                        <div className="tabela-responsiva">

                            <table className="tabela-dados">

                                <thead>
                                    <tr>
                                        <th>Cliente</th>
                                        <th>Telefone</th>
                                        <th>E-mail</th>
                                        <th>Endereço</th>
                                        <th>Ações</th>
                                    </tr>
                                </thead>

                                <tbody>

                                    {clientes.length === 0 ? (

                                        <tr>
                                            <td colSpan="5" className="tabela-vazia">
                                                Nenhum cliente cadastrado.
                                            </td>
                                        </tr>

                                    ) : (

                                        clientes.map((cliente) => (

                                            <tr key={cliente.id}>

                                                <td>
                                                    <div className="cliente-nome">
                                                        <div className="cliente-avatar">
                                                            <UserRound size={18} />
                                                        </div>

                                                        <strong>{cliente.nome}</strong>
                                                    </div>
                                                </td>

                                                <td>{cliente.telefone}</td>
                                                <td>{cliente.email}</td>
                                                <td>{cliente.endereco || '-'}</td>

                                                <td>
                                                    <div className="acoes-tabela">

                                                        <button
                                                            className="acao-editar"
                                                            title="Editar"
                                                            onClick={() => selecionarCliente(cliente)}
                                                        >
                                                            <Pencil size={17} />
                                                        </button>

                                                        <button
                                                            className="acao-excluir"
                                                            title="Excluir"
                                                            onClick={() => excluirCliente(cliente.id)}
                                                        >
                                                            <Trash2 size={17} />
                                                        </button>

                                                    </div>
                                                </td>

                                            </tr>

                                        ))

                                    )}

                                </tbody>

                            </table>

                        </div>

                    )}

                </div>

            </div>

        </PaginaLayout>
    )
}

export default Clientes