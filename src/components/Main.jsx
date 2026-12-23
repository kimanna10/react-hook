import { useState, useEffect, useRef } from 'react'
import RegistrationForm from './RegistrationForm'
import Timer from './Timer'
import Clock from './Clock'
import UserList from './UserList'
import { useTheme } from "../context/ThemeContext"
import Button from "./Button"
import HooksExample from './HooksExample'


const initialData = {
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    birthDate: "",
    gender: "",
    country: "",
    interests: [],
    terms: false,
}

function Main() {
    const [formData, setFormData] = useState(initialData)
    const [errors, setErrors] = useState({})
    const [isSubmitted, setIsSubmitted] = useState(false)


    const { theme } = useTheme() // вытащить из коробки

    function handleChange(event) {
        const { name, value, type, checked } = event.target

        setFormData((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value
        }));
    }

    function handleInterestsChange(interest) {
        // interest -> HTML
        // prev.interests -> [HTML, CSS]
        // prev.interests -> [CSS]

        // interest -> JS
        // prev.interests -> [HTML, CSS]
        // prev.interests -> [HTML, CSS, JS]
        setFormData((prev) => ({
            ...prev,
            interests: prev.interests.includes(interest)
                ? prev.interests.filter((item) => item !== interest) : [...prev.interests, interest],
        }))
    }

    function validateForm() {
        const newErrors = {}

        if (!formData.firstName.trim()) {
            newErrors.firstName = "Введите имя"
        } else if (formData.firstName.trim().length < 2) {
            newErrors.firstName = "Имя должно содержать минимум 2 символа"
        }

        if (!formData.lastName.trim()) {
            newErrors.lastName = "Введите фамилию"
        } else if (formData.lastName.trim().length < 2) {
            newErrors.lastName = "Фамилия должна содержать минимум 2 символа"
        }

        if (!formData.email.trim()) {
            newErrors.email = "Введите почту"
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = "Почта не корректная"
        }

        // Phone !!!!!!
        // "+ 7 777 796 23 22" -> "77777962322"
        const phone = formData.phone.replace(/\D/g, "")
        if (!formData.phone.trim()) {
            newErrors.phone = "Номер телефона обязателен к заполнению"
        } else if (phone.length < 10) {
            newErrors.phone = "Номер телефона должен сожержать минимуи 10 цифр"
        }


        if (!formData.gender) {
            newErrors.gender = "Укажите свой пол"
        }

        if (!formData.country) {
            newErrors.country = "Укажите страну"
        }

        if (!formData.terms) {
            newErrors.terms = "Требуется соглашение"
        }

        if (!formData.password) {
            newErrors.password = "Введите пароль"
        } else if (formData.password.length < 8 &&
            !/[A-Z]/.test(formData.password) &&
            !/[a-z]/.test(formData.password) &&
            !/[0-9]/.test(formData.password) &&
            !/[^A-Za-z0-9]/.test(formData.password)) {
            newErrors.password = "Паролль должен содержать миинимум 8 символов, хотя бы одну заглавную букву, одну строчную букву, одну цифру, @ # $ & "
        }


        if (!formData.confirmPassword) {
            newErrors.confirmPassword = "Подтвердите пароль"
        } else if (formData.password !== formData.confirmPassword) {
            newErrors.confirmPassword = "Пароли не совпадают"
        }

        return newErrors;
    }

    function handleSubmit(event) {
        event.preventDefault();
        const validationErrrors = validateForm()
        setErrors(validationErrrors)
    }
    // const [darkMode, setDarkMode] = useState(() => {
    //   return localStorage.getItem("theme") === "dark"
    // })

    // localStorage.setItem("theme", "dark");
    // localStorage.getItem("theme");
    // localStorage.removeItem("theme");

    // useEffect(() => {
    //   localStorage.setItem("theme", darkMode ? "dark" : "light");
    //   console.log(localStorage.getItem("theme"))
    // }, [darkMode])


    const clockRef = useRef(null)

    return (
        // <main className={` ${darkMode ? "dark" : "light"} dark:bg-indigo-950 bg-emerald-100 dark:text-white`}>
        // <button onClick={() => setDarkMode(prev => !prev)} className="p-4 rounded-3xl bg-amber-300 text-black">
        //     {darkMode ? "Light" : "Dark"}
        //  </button> 
        <main className={`${theme === "dark" ? "dark" : "light"} dark:bg-indigo-950 bg-emerald-100 dark:text-white`}>
            <Button />
            <RegistrationForm
                formData={formData}
                errors={errors}
                onChange={handleChange}
                onInterestsChange={handleInterestsChange}
                onSubmit={handleSubmit}
            />
            <HooksExample sectionRef={clockRef} />
            <Timer />
            <Clock sectionRef={clockRef} />
            <UserList />
        </main>
    )
}

export default Main