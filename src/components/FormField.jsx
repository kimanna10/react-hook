import '../App.css'
function FormField({
    label,
    name,
    type = "text",
    value,
    onChange,
    error,
    placeholder
}) {
    return (
        <div className="form__field">
            <label htmlFor={name} className="form__label">{label}</label>
            <input
                type={type}
                id={name}
                name={name}
                value={value}
                onChange={onChange}
                className={`form__input ${error ? "input-error" : ""}`}
                placeholder={placeholder}
            />
            {error && <p className="error__message">{error}</p>}
        </div>

    )
}
export default FormField