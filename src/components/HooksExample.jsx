import { useState, useRef } from 'react'
import '../App.css'

function HooksExample({ sectionRef }) {

    const [num, setNum] = useState(0);
    function add() {
        setNum((prevNum) => prevNum + 1)
        setNum((prevNum) => prevNum + 1)
        setNum((prevNum) => prevNum + 1) // num -> 3
    }

    const [subscription, setSubscription] = useState(false);
    const [name, setName] = useState("");

    const [user, setUser] = useState({
        id: 1,
        name: "Anna",
        city: "Almaty"
    })

    function changeCity(event) {
        event.preventDefault();

        setUser({
            ...user,
            city: event.target.city.value
        })
    }

    var number = 0
    function changeNumber() {
        number = number + 1;
        console.log(number)
    }

    // useState example
    const [count, setCount] = useState(0);

    // useRef example
    const countRef = useRef(0)

    function increase() {
        countRef.current++
        console.log(countRef.current)
    }

    // variable example
    let countVar = 0
    function increaseVar() {
        countVar++
        console.log(countVar)
    }

    // useRef и DOM
    const inputRef = useRef(null)

    function focusInput() {
        inputRef.current.focus()
        console.log(inputRef.current)
    }

    function scrollToClock() {
        sectionRef.current.scrollIntoView({ behavior: "smooth" }
        )
    }

    return (
        <div className="flex flex-col gap-4 p-4">
            <div className="flex gap-4 items-center">
                <h1>useState: {count}</h1>
                <button onClick={() => setCount(count + 1)} className="bg-blue-800 text-white p-2 rounded-xs cursor-pointer">+</button>

            </div>

            <div className="flex gap-4 items-center">
                <h1>useRef: {countRef.current}</h1>
                <button onClick={increase} className="bg-red-600 text-white p-2 rounded-xs cursor-pointer">+</button>
            </div>

            <div className="flex gap-4 items-center">
                <h1>variable: {countVar}</h1>
                <button onClick={increaseVar} className="bg-green-700 text-white p-2 rounded-xs cursor-pointer">+</button>
            </div>

            <div className="flex gap-4 items-center">
                <input ref={inputRef} type="text" placeholder="Введите имя" className="border border-b-indigo-900 p-4 rounded-xs focus:border-red-700 outline-none" />
                <button onClick={focusInput} className="bg-pink-500 text-white p-2 rounded-xs cursor-pointer">Фокус на элемент</button>
                <button onClick={() => inputRef.current.blur()} className="bg-orange-600 text-white p-2 rounded-xs cursor-pointer">Убрать фокус с элемента</button>
                <button onClick={scrollToClock} className="bg-teal-700 text-white p-2 rounded-xs cursor-pointer">Перейти на Часы</button>
            </div>



            {/* <h2>{num}</h2>
            <button onClick={add}>+3</button>

            <h3>{number}</h3>
            <button onClick={changeNumber}>Изменить число</button>

            <h3>{subscription ? "Вы подписаны!" : "Вы отписались!"}</h3>
            <button onClick={() => setSubscription(!subscription)}>{subscription ? "Отписаться" : "Подписаться"}</button>

            <h3>Привет, {name}</h3>
            <input type="text" value={name} placeholder="Введите имя" onChange={(event) => setName(event.target.value)} />

            <div>
                <h4>{user.name}</h4>
                <span>{user.id}</span>
                <p>{user.city}</p>
                <form onSubmit={changeCity}>
                    <input type="text" defaultValue={user.city} placeholder="Введите город" name="city" />
                    <input type="submit" value="Сохранить" />
                </form>
            </div> */}




        </div>
    )
}

export default HooksExample
