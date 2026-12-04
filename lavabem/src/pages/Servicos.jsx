import { useEffect, useState } from 'react'

import {
    Shirt,
    Droplets,
    Sparkles,
    Wind,
    Package,
    CircleDollarSign
} from 'lucide-react'

import { supabase } from '../supabase'
import PaginaLayout from '../component/PaginaLayout'

function Servicos() {

    const [servicos, setServicos] = useState([])
    const [carregando, setCarregando] = useState(true)

    useEffect(() => {
        buscarServicos()
    }, [])

    async function buscarServicos() {

        const { data, error } = await supabase
            .from('servicos')
            .select('*')
            .order('nome')

        if (!error) {
            setServicos(data)
        }

        setCarregando(false)
    }

    const icones = [
        <Shirt size={28} />,
        <Droplets size={28} />,
        <Sparkles size={28} />,
        <Wind size={28} />,
        <Package size={28} />
    ]

    return (

        <PaginaLayout>

            <div className="pagina-servicos">

                <div className="pagina-topo">

                    <div>
                        <span className="subtitulo">NOSSOS SERVIÇOS</span>

                        <h1>Tipos de lavagem</h1>

                        <p>
                            Conheça os cuidados oferecidos pela LavaBem.
                        </p>
                    </div>

                </div>

                {carregando ? (

                    <p>Carregando serviços...</p>

                ) : (

                    <div className="grade-servicos">

                        {servicos.length === 0 ? (

                            <p>Nenhum serviço cadastrado.</p>

                        ) : (

                            servicos.map((servico, index) => (

                                <div className="card-servico" key={servico.id}>

                                    <div className={`servico-icone servico-cor-${index % 5}`}>
                                        {icones[index % 5]}
                                    </div>

                                    <h2>{servico.nome}</h2>

                                    <p>{servico.descricao}</p>

                                    <div className="servico-preco">
                                        <CircleDollarSign size={18} />

                                        {Number(servico.preco).toLocaleString(
                                            'pt-BR',
                                            {
                                                style: 'currency',
                                                currency: 'BRL'
                                            }
                                        )}
                                    </div>

                                </div>

                            ))

                        )}

                    </div>

                )}

            </div>

        </PaginaLayout>
    )
}

export default Servicos