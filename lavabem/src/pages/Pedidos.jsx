import { useEffect, useState } from 'react'

import {
    ClipboardList,
    Plus,
    Shirt,
    CalendarDays,
    CheckCircle
} from 'lucide-react'

import { supabase } from '../supabase'
import PaginaLayout from '../component/PaginaLayout'
import Botao from '../component/Botao'

function Pedidos() {

    const [pedidos, setPedidos] = useState([])
    const [clientes, setClientes] = useState([])
    const [servicos, setServicos] = useState([])

    const [clienteId, setClienteId] = useState('')
    const [servicoId, setServicoId] = useState('')
    const [dataEntrega, setDataEntrega] = useState('')
    const [observacoes, setObservacoes] = useState('')

    const [mensagem, setMensagem] = useState('')
    const [erro, setErro] = useState(false)
    const [carregando, setCarregando] = useState(true)
    const [salvando, setSalvando] = useState(false)

    useEffect(() => {
        carregarDados()
    }, [])

    async function carregarDados() {

        setCarregando(true)

        const [resultadoPedidos, resultadoClientes, resultadoServicos] =
            await Promise.all([

                supabase
                    .from('pedidos')
                    .select('*, clientes(nome), servicos(nome)')
                    .order('created_at', { ascending: false }),

                supabase
                    .from('clientes')
                    .select('*')
                    .order('nome'),

                supabase
                    .from('servicos')
                    .select('*')
                    .order('nome')

            ])

        if (resultadoPedidos.error) {
            setErro(true)
            setMensagem('Erro ao carregar pedidos: ' + resultadoPedidos.error.message)
        } else {
            setPedidos(resultadoPedidos.data)
        }

        if (resultadoClientes.data) {
            setClientes(resultadoClientes.data)
        }

        if (resultadoServicos.data) {
            setServicos(resultadoServicos.data)
        }

        setCarregando(false)
    }

    async function cadastrarPedido(e) {

        e.preventDefault()

        if (!clienteId || !servicoId || !dataEntrega) {
            setErro(true)
            setMensagem('Selecione o cliente, o serviço e a data de entrega!')
            return
        }

        const dataSelecionada = new Date(`${dataEntrega}T00:00:00`)
        const hoje = new Date()
        hoje.setHours(0, 0, 0, 0)

        if (dataSelecionada < hoje) {
            setErro(true)
            setMensagem('A data de entrega não pode ser anterior a hoje!')
            return
        }

        const servicoSelecionado = servicos.find(
            (servico) => String(servico.id) === String(servicoId)
        )

        if (!servicoSelecionado) {
            setErro(true)
            setMensagem('Selecione um serviço válido!')
            return
        }

        setSalvando(true)
        setMensagem('')

        const { error } = await supabase
            .from('pedidos')
            .insert([{
                cliente_id: Number(clienteId),
                servico_id: Number(servicoId),
                data_entrega: dataEntrega,
                observacoes: observacoes.trim(),
                status: 'Recebido',
                valor_total: Number(servicoSelecionado.preco)
            }])

        setSalvando(false)

        if (error) {

            setErro(true)
            setMensagem('Erro ao cadastrar pedido: ' + error.message)

        } else {

            setErro(false)
            setMensagem('Pedido cadastrado com sucesso!')

            setClienteId('')
            setServicoId('')
            setDataEntrega('')
            setObservacoes('')

            await carregarDados()
        }
    }

    async function atualizarStatus(id, novoStatus) {

        const { error } = await supabase
            .from('pedidos')
            .update({ status: novoStatus })
            .eq('id', id)

        if (error) {
            setErro(true)
            setMensagem('Erro ao atualizar status: ' + error.message)
        } else {
            setErro(false)
            setMensagem('Status atualizado com sucesso!')
            await carregarDados()
        }
    }

    function formatarPreco(valor) {

        return Number(valor).toLocaleString('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        })
    }

    return (

        <PaginaLayout>

            <div className="pagina-pedidos">

                <div className="pagina-topo">

                    <div>
                        <span className="subtitulo">CONTROLE DA LAVANDERIA</span>

                        <h1>Pedidos</h1>

                        <p>
                            Registre e acompanhe os pedidos dos clientes.
                        </p>
                    </div>

                </div>

                <div className="cartao-formulario">

                    <div className="titulo-cartao">

                        <div className="titulo-icone">
                            <Plus size={22} />
                        </div>

                        <div>
                            <h2>Novo pedido</h2>
                            <p>Preencha os dados para registrar uma lavagem.</p>
                        </div>

                    </div>

                    <form onSubmit={cadastrarPedido}>

                        <div className="grade-formulario">

                            <div className="campo-texto">
                                <label>Cliente *</label>

                                <select
                                    value={clienteId}
                                    onChange={(e) => setClienteId(e.target.value)}
                                    required
                                >
                                    <option value="">Selecione um cliente</option>

                                    {clientes.map((cliente) => (
                                        <option key={cliente.id} value={cliente.id}>
                                            {cliente.nome}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="campo-texto">
                                <label>Tipo de lavagem *</label>

                                <select
                                    value={servicoId}
                                    onChange={(e) => setServicoId(e.target.value)}
                                    required
                                >
                                    <option value="">Selecione um serviço</option>

                                    {servicos.map((servico) => (
                                        <option key={servico.id} value={servico.id}>
                                            {servico.nome} - {formatarPreco(servico.preco)}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="campo-texto">
                                <label>Data de entrega *</label>

                                <input
                                    type="date"
                                    value={dataEntrega}
                                    onChange={(e) => setDataEntrega(e.target.value)}
                                    required
                                />
                            </div>

                        </div>

                        <div className="campo-texto">
                            <label>Observações</label>

                            <textarea
                                value={observacoes}
                                onChange={(e) => setObservacoes(e.target.value)}
                                placeholder="Ex: roupas delicadas, manchas específicas..."
                                rows="3"
                            />
                        </div>

                        {mensagem && (
                            <div className={erro ? 'alerta-erro' : 'alerta-sucesso'}>
                                {mensagem}
                            </div>
                        )}

                        <div className="botoes-formulario">

                            <Botao tipo="submit" disabled={salvando}>
                                {salvando ? 'Salvando...' : 'Registrar pedido'}
                            </Botao>

                        </div>

                    </form>

                </div>

                <div className="cartao-listagem">

                    <div className="titulo-cartao">

                        <div className="titulo-icone">
                            <ClipboardList size={22} />
                        </div>

                        <div>
                            <h2>Pedidos registrados</h2>
                            <p>{pedidos.length} pedidos encontrados</p>
                        </div>

                    </div>

                    {carregando ? (

                        <p>Carregando pedidos...</p>

                    ) : (

                        <div className="tabela-responsiva">

                            <table className="tabela-dados">

                                <thead>
                                    <tr>
                                        <th>Pedido</th>
                                        <th>Cliente</th>
                                        <th>Serviço</th>
                                        <th>Entrega</th>
                                        <th>Valor</th>
                                        <th>Status</th>
                                    </tr>
                                </thead>

                                <tbody>

                                    {pedidos.length === 0 ? (

                                        <tr>
                                            <td colSpan="6" className="tabela-vazia">
                                                Nenhum pedido registrado.
                                            </td>
                                        </tr>

                                    ) : (

                                        pedidos.map((pedido) => (

                                            <tr key={pedido.id}>

                                                <td>
                                                    <strong>#{pedido.id}</strong>
                                                </td>

                                                <td>{pedido.clientes?.nome || '-'}</td>

                                                <td>
                                                    <div className="servico-tabela">
                                                        <Shirt size={16} />
                                                        {pedido.servicos?.nome || '-'}
                                                    </div>
                                                </td>

                                                <td>
                                                    <div className="data-tabela">
                                                        <CalendarDays size={15} />
                                                        {new Date(`${pedido.data_entrega}T00:00:00`).toLocaleDateString('pt-BR')}
                                                    </div>
                                                </td>

                                                <td>
                                                    <strong className="valor-pedido">
                                                        {formatarPreco(pedido.valor_total)}
                                                    </strong>
                                                </td>

                                                <td>
                                                    <select
                                                        className="select-status"
                                                        value={pedido.status}
                                                        onChange={(e) => atualizarStatus(
                                                            pedido.id,
                                                            e.target.value
                                                        )}
                                                    >
                                                        <option value="Recebido">Recebido</option>
                                                        <option value="Em lavagem">Em lavagem</option>
                                                        <option value="Pronto">Pronto</option>
                                                        <option value="Entregue">Entregue</option>
                                                    </select>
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

export default Pedidos