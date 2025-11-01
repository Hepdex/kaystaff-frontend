import Header from "../Components/Header";
import Policy from "../Components/Policy";
import Footer from "../Components/Footer";
import TitleUpdater from "../utilities/TitleUpdater";

export default  function PolicyPage(){
    TitleUpdater("Privacy Policy | Kaystaff LLC")

    return <>
        <Header />
        <Policy />
        <Footer />
    </>
}