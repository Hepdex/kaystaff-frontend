import Header from "../Components/Header";
import Footer from "../Components/Footer";
import Career from "../Components/Career";
import titleUpdater from "../utilities/TitleUpdater";

export default function CarreerPage(){

    titleUpdater("Career | Kaystaff LLC");
    return <>
        <Header />
        <Career />
        <Footer />
    </>
}