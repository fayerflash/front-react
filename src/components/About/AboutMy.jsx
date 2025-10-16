import './AboutMy.css'
import shamil from '../../assets/shamil.jpg'
import html from '../../assets/html.svg'
import css from '../../assets/css.svg'
import js from '../../assets/js.svg'
import redux from '../../assets/redux.svg'
import git from '../../assets/git.svg'
import react from '../../assets/react.svg'
export default function AboutMy () {
    const shamka = 'Самый лучший фронтендер планеты'
    const stack = 'мои умения'
    return (
        <>
        <div className='wrapperAboutMy'>
            <h2 className='aboutes'>Обо мне</h2>
            <p className='qualities'>
                <strong>
                        Ответственность
                </strong> — это не просто слово для меня. Это основа моей работы.
                Когда я берусь за проект, я довожу его до конца, даже если нужно разобраться в чём-то новом. 
            </p>
            <p className='qualities'>
                <strong>
                    Качество исполнения
                </strong> — это не случайность, а системный подход.
            </p>
            <div className='wrapperBio'>
                <img className='shama' src={shamil} alt={shamka} />
                <div>
                    <h3 className='myName'>DANIEL ANDREEVITCH KOTELNIKOV</h3>
                    <p className='myJob'>Frontend Delevoper</p>
                    <p className='bio'>
                        <strong>
                            Мой путь в разработке начался в 5 классе
                        </strong> с экспериментов: подключал движки сайтов к доменам, настраивал локальные серверы. В университете углубился в изучение HTML/CSS, JavaScript и React, параллельно создавая пет-проекты. 
                        За последний год коммерческого опыта работал с React и TypeScript, оптимизировал производительность и адаптировал интерфейсы под разные устройства.
                        Мне нравится сочетание творчества и логики во фронтенде — когда код превращается в удобный интерфейс. Стараюсь делать не просто работающие, но и поддерживаемые решения. 
                        Сейчас углубляю знания в Node.js и оптимизацию рендеринга.
                    </p>
                </div>
            </div>
            <div>
            <h3 className='myName'>Мой стэк</h3>
            <ul className='mystack'>
                <li><img src={html} alt={stack} /></li>
                <li><img src={css} alt={stack} /></li>
                <li><img src={js} alt={stack}/></li>
                <li><img src={redux} alt={stack} /></li>
                <li><img src={git} alt={stack} /></li>
                <li><img src={react} alt={stack} /></li>
            </ul>
            </div>
        </div>
        </>
    )
}