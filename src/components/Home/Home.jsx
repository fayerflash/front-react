/* eslint-disable no-unused-vars */
import { motion } from "framer-motion";
import './Home.css';
const TypewriterText = ({ text, className, delay = 0 }) => {
  return (
    <motion.div
      initial={{ width: 0, opacity: 0 }}
      animate={{ width: "100%", opacity: 1 }}
      transition={{
        duration: text.length * 0.2, 
        delay: delay,
        ease: [0.19, 1, 0.22, 1]
      }}
      style={{
        overflow: "hidden",
        whiteSpace: "nowrap",

      }}
      className={className}
    >
      {text}
    </motion.div>
  );
};
export default function Home() {
  return (
    <div className='homes'>
      <TypewriterText 
        text="Привет, меня зовут" 
        className="hello" 
        delay={0.9}
      />
      
      <TypewriterText 
        text="Daniel Kotelnikov" 
        className="my-name" 
        delay={1.5}
      />
      
      <TypewriterText 
        text="Я, Frontend Developer" 
        className="delevoper" 
        delay={2}
      />
    </div>
  );
}