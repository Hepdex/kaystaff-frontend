import Header from "../Components/Header";
import Ethics from "../Components/Ethics";
import Footer from "../Components/Footer";
import TitleUpdater from "../utilities/TitleUpdater";

export default  function EthicsPage(){
     TitleUpdater("Ethics & Compliance | Kaystaff LLC");
     
    return <>
        <Header />
        <Ethics />
        <Footer />
    </>
}