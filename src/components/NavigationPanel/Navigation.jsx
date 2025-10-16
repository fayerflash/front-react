import './Navigation.css'
export default function Navigation ({setActiveSection}) {
    const buttonClick = (clicked)=> {
        setActiveSection(clicked)
    }
    return (
        <>
        <section className='section-navigation'>
            <div className='wrapper-navigation'>
            <div>
                <h2 className='navigation'>НАВИГАЦИЯ</h2>
            </div>
            <div className='wrapper-button'>
                <button className='home' onClick={()=>buttonClick('home')}>Главная</button>
                <button className='home about' onClick={()=>buttonClick('about')}>Обо мне</button>
                <button className='home about' onClick={()=>buttonClick('portfolio')}>Портфолио</button>
                <button className='home about' onClick={buttonClick}>Резюме</button>
                <button className='contacts about' onClick={()=>buttonClick('contacts')}>Контакты</button>
                <span>©️Все права защищены. 2025</span>
            </div>
            </div>
        </section>
        </>
    )
}