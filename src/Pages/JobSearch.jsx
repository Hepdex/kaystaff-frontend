import Header from "../Components/Header";
import SectionDivider from "../Components/SectionDivider";
import JobSearchResults from "../Components/JobSearchResults";
import Footer from "../Components/Footer";
export default function JobSearch(){

 
    return <>
         <Header />
         <SectionDivider value1="Find Jobs" value2="Find Your Next Opportunity with Kaystaff" search={true} />
        <JobSearchResults />
        <Footer />
    </>
}