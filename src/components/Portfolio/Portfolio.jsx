/* eslint-disable no-unused-vars */
import './Portfolio.css'
import ModalShow from '../ModalShow/ModalShow';
import { motion } from "framer-motion";
import { useState } from 'react';
import projectFrame from '../../assets/project-frame.png'
export default function Portfolio () {
const cardsProject = [
    {id:1, className: 'one'},
    {id:2, className:'two'}, 
    {id:3, className:'three'},
    {className:'four'}
];
const cardAnimation = {
    hidden: { opacity: 0, x: -100 },
    visible: (custom) => ({
      opacity: 1,
      x: 0,
      transition: {
        delay: custom * 0.2, 
        duration: 0.7,
        ease: "easeOut"
      }
    })
  };
    const AltProject = 'Мой проект'
    const [click, setCklick] = useState(false)
    const modal = ()=> {
        
    }
    return (
        <>
        <div className='wrapperPortfolio'>
            <div>
                <h2 className='myPortfolio'>Моё портфолио</h2>
                <p className='portfolioDescription'>
                    <strong>
                        Моё портфолио — это история моего роста во фронтенд-разработке.
                    </strong> Здесь собраны проекты, где я соединяю чистый код с продуманным UX. Каждая работа — пример моего подхода: ответственность за сроки и внимание к деталям. Я специализируюсь на React, адаптивной вёрстке и оптимизации производительности. Эти проекты показывают, как я превращаю идеи в работающие цифровые продукты.
                </p>
            </div>
            <div className='wrapperProject'
            >   {cardsProject.map((cards, index)=> (
                <motion.a key={cards.id}
                href=""
                className={cards.className}
                variants={cardAnimation}
                initial="hidden"
                animate="visible"
                custom={index} 
                whileHover={{ scale: 1.05 }} 
                whileTap={{ scale: 0.95 }}>
                    <img src={projectFrame} alt={AltProject} />
                </motion.a>
        ))}
        </div>
        <ModalShow></ModalShow>
        </div>
        </>
    )
}