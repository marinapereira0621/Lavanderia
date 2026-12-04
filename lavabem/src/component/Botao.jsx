function Botao({
    children,
    onClick,
    tipo = 'button',
    cor = 'azul',
    disabled = false
}) {

    return (
        <button
            type={tipo}
            className={`botao ${cor}`}
            onClick={onClick}
            disabled={disabled}
        >
            {children}
        </button>
    )
}

export default Botao