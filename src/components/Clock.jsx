import { useState, useEffect, useRef } from "react"

function Clock({ sectionRef }) {
    const [time, setTime] = useState(new Date())
    const [format, setFormat] = useState("24")

    useEffect(() => {
        const clock = setInterval(() => {
            setTime(new Date())
        }, 1000)
        return () => clearInterval(clock)
    }, [])




    return (
        <div className="p-4 space-y-2" ref={sectionRef} >
            <h2 className="">Digital Clock</h2>
            <p>{time.toLocaleTimeString("ru-RU", {
                hour12: format === "12"
            })}</p>

            <p>{time.toLocaleDateString("ru-RU", {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric"
            })}</p>

            <button
                onClick={() => setFormat(format === "24" ? "12" : "24")}
                className="p-4 bg-blue-600 text-amber-50 cursor-pointer" >
                Сменить на {format === "24" ? "12" : "24"} формат
            </button>
        </div>
    )

}
export default Clock