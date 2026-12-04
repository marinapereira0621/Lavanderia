function CampoTexto({
    label,
    tipo = 'text',
    value,
    onChange,
    placeholder = '',
    obrigatorio = false
}) {

    return (
        <div className="campo-texto">

            <label>{label}</label>

            <input
                type={tipo}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                required={obrigatorio}
            />

        </div>
    )
}

export default CampoTexto