import './Contacts.css'
import { useState } from 'react'
export default function Contacts () {
    const [name, setName] = useState('')
    function newName (event) {
        setName(event.target.value)
    }
    const [email, setEmail] = useState('')
    function newEmail (event) {
        setEmail(event.target.value)
    }
    return (
        <>
        <div className='WrapperContacts'>
            <h2 className='myContacts'>Мои Контакты</h2>
            <p className='question'>
                <strong>Если у вас есть вопросы</strong> — смело пишите мне в любое удобное время, с радостью проконсультирую!</p>
                <p className='question'><strong>Хотите заказать современный сайт?</strong> Оставьте заявку — обсудим и подберём оптимальное решение.</p>
                <p className='question'><strong>Готов помочь с разработкой</strong> — от лендингов до сложных веб-приложений. Пишите, всё обсудим!</p>
                <p className='question'><strong>Есть идея, но не знаете, как реализовать?</strong> Расскажите о ней — вместе создадим крутой продукт.
            </p>
            <div className='wrapperForms'>
            <h2 className='myContacts application'>Оставляйте заявку</h2>
                <form method="post">
                    <input id='name' type="name" placeholder='Имя' value={name} onChange={newName} required/>
                    <input id='email' type="email" placeholder='Электронная почтa' value={email} onChange={newEmail} required/>
                    <input id='subject' type="text" placeholder='Ваш  вопрос' required/>
                    <textarea placeholder='Комментарий'></textarea>
                    <button className='submit' type="submit">Отправить</button>
                </form>
            </div>
        </div>
        </>
    )
}