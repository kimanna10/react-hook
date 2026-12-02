function SelectField({
    label,
    name,
    value,
    onChange,
    options,
    error
}) {
    return (
        <div className="form__field">
            <label htmlFor={name} className="form__label">{label}</label>
            <select
                name={name}
                id={name}
                value={value}
                onChange={onChange}
                className={`form__input ${error ? "input-error" : ""}`}
            >
                <option value="">Select {label.toLowerCase()}</option>
                {options.map((option) => (
                    <option key={option} value={option}>{option}</option>
                ))}
            </select>
            {error && <p className="error__message">{error}</p>}
        </div>
    )
}
export default SelectField