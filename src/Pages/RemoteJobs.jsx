import Header from "../Components/Header";
import SectionDivider from "../Components/SectionDivider";
import RemoteJobs from "../Components/RemoteJobs";
import AvailableJobs from "../Components/AvailableJobs";
import Footer from "../Components/Footer";
import TitleUpdater from "../utilities/TitleUpdater";

export default function RemoteJobsPage(){
     TitleUpdater("Find Jobs | Kaystaff LLC");


    return <>
         <Header />
         <SectionDivider value1="Find Jobs" value2="Find Your Next Opportunity with Kaystaff" search={true} />
         <AvailableJobs />
        <RemoteJobs />
        <Footer />
    </>
}