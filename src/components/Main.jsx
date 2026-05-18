import Nav from "./Nav"
import Hero from './Hero'
import Projects from "./Projects"
import Testimonials from "./Testimonials"
import Footer from "./Footer"

function Main(){
  return (
    <>
        <div className='bg-indigo-600'>
            <Nav/>
            <Hero/>
            <Projects/>
            <Testimonials/>
            <Footer/>
        </div>        
    </>
  )
}

export default Main

