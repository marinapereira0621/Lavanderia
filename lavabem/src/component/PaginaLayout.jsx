import Cabecalho from './Cabecalho'
import MenuLateral from './MenuLateral'

function PaginaLayout({ children }) {

    return (

        <div className="sistema">

            <Cabecalho />

            <div className="estrutura">

                <MenuLateral />

                <main className="conteudo">
                    {children}
                </main>

            </div>

        </div>

    )
}

export default PaginaLayout