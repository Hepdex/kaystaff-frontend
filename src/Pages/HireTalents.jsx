import Header from "../Components/Header";
import SectionDivider from "../Components/SectionDivider";
import HireTalents from "../Components/HireTalents";
import Footer from "../Components/Footer";
import TitleUpdater from "../utilities/TitleUpdater";


export default function HireTalentsPage(){
      TitleUpdater("Hire Global Talent | Kaystaff LLC");
    
    return <>
        <Header />
        <SectionDivider value1="Hire Global Talent" value2="Staffing and Workforce solutions made Easy" />
        <HireTalents />
        <Footer />
    </>
}