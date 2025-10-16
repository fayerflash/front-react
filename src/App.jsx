import './App.css'
import { useState } from 'react'
import Navigation from './components/NavigationPanel/Navigation'
import Home from './components/Home/Home'
import AboutMy from './components/About/AboutMy'
import Portfolio from './components/Portfolio/Portfolio'
import Contacts from './components/Contacts/Contacts'
function App() {
  const [time, setTime] = useState(new Date ())
  setInterval(() => {
    setTime(new Date())
  }, 1000);
  const [activeSection, setActiveSection] = useState('home') 
  const RenderContent = ()=> {
    switch(activeSection) {
      case 'home':
      return <Home></Home>;
      case 'about':
        return <AboutMy></AboutMy>;
      case 'portfolio':
        return <Portfolio></Portfolio>;
        case 'contacts':
          return <Contacts></Contacts>;
    }
  }
  return (
    <>  
      <header>
            <div className='wrapperTime'>
              <span className='time'>Время cейчас: {time.toLocaleTimeString()}</span>
            </div>
      </header>
        <Navigation activeSection = {activeSection} setActiveSection = {setActiveSection}></Navigation>
        <section>{RenderContent()}</section>
      <footer></footer>
    </>
  )

}

export default App
