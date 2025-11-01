import Header from "../Components/Header";
import Terms from "../Components/Terms";
import Footer from "../Components/Footer";
import TitleUpdater from "../utilities/TitleUpdater";

export default  function TermsPage(){
    TitleUpdater("Terms of Use | Kaystaff LLC");

    return <>
        <Header />
        <Terms />
        <Footer />
    </>
}