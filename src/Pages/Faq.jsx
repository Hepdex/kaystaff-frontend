import Header from "../Components/Header";
import FAQ from "../Components/FAQ";
import Footer from "../Components/Footer";
import TitleUpdater from "../utilities/TitleUpdater";

export default function Faq(){
       TitleUpdater("FAQ | Kaystaff LLC");

     return <>
        <Header />
        <FAQ top={"180px"} />
        <Footer />
     </>
};