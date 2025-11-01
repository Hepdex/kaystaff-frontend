import Header from "../Components/Header"
import Hero from "../Components/Hero"
import About from "../Components/About"
import ServicesMain from "../Components/ServicesMain"
import Steps from "../Components/Steps"
import Steps2 from "../Components/Steps2"
import Expertise from "../Components/Expertise"
import Testimonials from "../Components/Testimonial"
import Footer from "../Components/Footer"
import Whykaystaff from "../Components/Whykaystaff"
import TitleUpdater from "../utilities/TitleUpdater"


export default function Home(){
    TitleUpdater(`Kaystaff LLC - Your Talent Partner for Staffing & Workforce Solutions.`);

    return <>
        <Header />
        <Hero />
        <About />
        <Whykaystaff />
        <ServicesMain />
        <Steps2 />
        <Expertise />
        <Testimonials />
        <Footer />
    </>
}