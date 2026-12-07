import { useState, useEffect } from 'react';
import '../App.css';

function Timer() {
    // Состояния
    const [seconds, setSeconds] = useState(0); // Время в секундах
    const [isRunning, setIsRunning] = useState(false); // Состояние работы таймера
    const [intervalId, setIntervalId] = useState(null); // Идентификатор интервала для остановки

    // useEffect для обновления таймера
    useEffect(() => {
        // Если таймер запущен, начинаем отсчет
        if (isRunning) {
            const id = setInterval(() => {
                setSeconds(prevSeconds => prevSeconds + 1); // Увеличиваем количество секунд
            }, 1000); // Обновление каждую секунду
            setIntervalId(id); // Сохраняем идентификатор интервала

            // Очистка интервала при размонтировании компонента или остановке таймера
            return () => clearInterval(id);
        } else {
            // Если таймер не работает, очищаем интервал
            clearInterval(intervalId);
        }
    }, [isRunning]);

    // Функции для управления таймером
    const startTimer = () => setIsRunning(true);
    const pauseTimer = () => setIsRunning(false);
    const resetTimer = () => {
        setIsRunning(false);
        setSeconds(0);
    };

    return (
        <div className="p-4">
            <h1 className="text-xl font-bold">Таймер</h1>
            <div className="my-4 text-2xl">
                <p>{seconds} секунд</p>
            </div>
            <div className="flex space-x-4">
                <button
                    className="bg-blue-500 text-white px-4 py-2 rounded cursor-pointer"
                    onClick={startTimer}
                >
                    Старт
                </button>
                <button
                    className="bg-yellow-500 text-white px-4 py-2 rounded cursor-pointer"
                    onClick={pauseTimer}
                >
                    Пауза
                </button>
                <button
                    className="bg-red-500 text-white px-4 py-2 rounded cursor-pointer"
                    onClick={resetTimer}
                >
                    Сброс
                </button>
            </div>
        </div>
    );
}

export default Timer;