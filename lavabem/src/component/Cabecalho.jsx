import { Droplets, Sparkles } from 'lucide-react'

function Cabecalho() {

    return (

        <header className="cabecalho">

            <div className="marca-lavanderia">

                <div className="marca-icone">
                    <Droplets size={27} />
                </div>

                <div>
                    <h2>LavaBem</h2>
                    <span>LAVANDERIA</span>
                </div>

            </div>

            <div className="cabecalho-direita">
                <Sparkles size={17} />
                <span>Cuidado em cada detalhe</span>
            </div>

        </header>

    )
}

export default Cabecalho