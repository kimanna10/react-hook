import { useState } from 'react'
import '../App.css'

function HooksExample() {
    const [count, setCount] = useState(0);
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

    return (
        <>
            <h1>{count}</h1>
            <button onClick={() => setCount(count + 1)}>+</button>

            <h2>{num}</h2>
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
            </div>




        </>
    )
}

export default HooksExample
