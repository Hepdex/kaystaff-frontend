import Header from "../Components/Header";
import Accessibility from "../Components/Accessibility";
import Footer from "../Components/Footer";
import TitleUpdater from "../utilities/TitleUpdater";

export default function AccessibilityPage(){
    TitleUpdater("Accessibility | Kaystaff LLC");

    return <>
        <Header />
        <Accessibility />
        <Footer />
    </>
}