import Header from "../Components/Header";
import Sitemap from "../Components/Sitemap";
import Footer from "../Components/Footer";
import TitleUpdater from "../utilities/TitleUpdater";

export default  function SitemapPage(){
       TitleUpdater("Sitemap | Kaystaff LLC");

    return <>
        <Header />
        <Sitemap />
        <Footer />
    </>
}