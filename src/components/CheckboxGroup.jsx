const interestsList = [
    "Go lang",
    "Figma",
    "HTML",
    "JavaScript",
    "CSS"
]
function CheckboxGroup({
    selected,
    onChange,
}) {
    return (
        <div className="form__field">
            <label className="group-label">Your interests</label>
            <div className="group-list">
                {interestsList.map((item) => (
                    <label key={item}>
                        <input
                            type="checkbox"
                            checked={selected.includes(item)}
                            onChange={() => onChange(item)}
                        />
                        <span>{item}</span>
                    </label>
                ))
                }
            </div>
        </div>
    )
}
export default CheckboxGroup