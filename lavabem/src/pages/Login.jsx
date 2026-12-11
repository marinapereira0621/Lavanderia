
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Droplets, Sparkles, LockKeyhole } from 'lucide-react'
import { supabase } from '../supabase'
import CampoTexto from '../component/CampoTexto'
import Botao from '../component/Botao'
import './Login.css'
import lavanderiaImagem from '../imagens/lavanderia.jpg'
function Login() {
    const navegar = useNavigate()
    const [email, setEmail] = useState('')
    const [senha, setSenha] = useState('')
    const [mensagem, setMensagem] = useState('')
    const [carregando, setCarregando] = useState(false)
    async function entrar(e) {
        e.preventDefault()
        if (!email.trim() || !senha) {
            setMensagem('Preencha todos os campos!')
            return
        }
        setCarregando(true)
        setMensagem('')
        const { error } = await supabase.auth.signInWithPassword({
            email: email.trim(),
            password: senha
        })
        setCarregando(false)
        if (error) {
            setMensagem('E-mail ou senha incorretos!')
        } else {
            navegar('/dashboard')
        }
    }
    return (
        <div className="tela-login">
            <div
    className="login-lateral"
    style={{
        backgroundImage: `
            linear-gradient(
                rgba(13, 45, 65, 0.35),
                rgba(13, 45, 65, 0.60)
            ),
            url(${lavanderiaImagem})
        `
    }}
>
                <div className="login-marca">
                    <Droplets size={38} />
                </div>
                <span className="login-identificacao">
                    LAVANDERIA PROFISSIONAL
                </span>
                <h1>Suas roupas em boas mãos.</h1>
                <p>
                    Organização, cuidado e praticidade
                    para administrar sua lavanderia.
                </p>
                <div className="login-detalhes">
                    <Sparkles size={20} />
                    Cuidado em cada detalhe.
                </div>
                <div className="login-bolhas bolha-um"></div>
                <div className="login-bolhas bolha-dois"></div>
            </div>
            <div className="login-formulario-area">
                <form className="login-formulario" onSubmit={entrar}>
                    <div className="login-icone">
                        <LockKeyhole size={24} />
                    </div>
                    <span className="login-bemvindo">
                        BEM-VINDO(A)
                    </span>
                    <h2>Acesse sua conta</h2>
                    <p>
                        Informe seus dados para entrar no sistema.
                    </p>
                    <CampoTexto
                        label="E-mail"
                        tipo="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="seuemail@email.com"
                    />
                    <CampoTexto
                        label="Senha"
                        tipo="password"
                        value={senha}
                        onChange={(e) => setSenha(e.target.value)}
                        placeholder="Digite sua senha"
                    />
                    {mensagem && (
                        <div className="alerta-erro">
                            {mensagem}
                        </div>
                    )}
                    <Botao tipo="submit" disabled={carregando}>
                        {carregando ? 'Entrando...' : 'Entrar no sistema'}
                    </Botao>
                    <span className="login-rodape">
                        LavaBem • Sistema de Gestão
                    </span>
                </form>
            </div>
        </div>
    )
}
export default Login

