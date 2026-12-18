import { useTheme } from "../context/ThemeContext"

function Button() {
    const { theme, toggleTheme } = useTheme() // вытащить из коробки

    return (
        <button onClick={toggleTheme} className="p-4 rounded-3xl bg-amber-300 text-black cursor-pointer">
            {theme === "dark" ? "Light" : "Dark"}
        </button>
    )
}
export default Button