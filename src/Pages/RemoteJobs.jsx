import Header from "../Components/Header";
import SectionDivider from "../Components/SectionDivider";
import RemoteJobs from "../Components/RemoteJobs";
import AvailableJobs from "../Components/AvailableJobs";
import Footer from "../Components/Footer";
import TitleUpdater from "../utilities/TitleUpdater";
import { useState, useEffect } from "react";
import api from "../Hooks/Api";


export default function RemoteJobsPage(){
     TitleUpdater("Find Jobs | Kaystaff LLC");
    
      const [searchJobTitle, setSearchJobTitle]  = useState("");
      const [searchCountry, setSearchCountry]  = useState("");
      const [isToggled, setIsToggled]  = useState(false);
        const [jobs, setJobs] = useState([]);
        const [loading, setLoading] = useState(true);
       const [pageCount, setPageCount] = useState(1);


      useEffect(() => {
        setLoading(true);
        const fetchJobs = async () => {
                try {
                const response = await api.get(`/jobs?pg=${pageCount}&max=20`,);
                setJobs(response.data);
            } catch (err) {
                setError(err.response?.data?.message || "Failed to load jobs");
            } finally {
                setLoading(false);
            }
        }

        fetchJobs();
      }, [isToggled])
     
    const handleJobSearch = async (e) => {
            e.preventDefault();
            try {
            setLoading(true);
            const response = await api.get(`/jobs?country=${searchCountry}&jobTitle=${searchJobTitle}`);
            setJobs(response.data);
            } catch (err) {
                console.log(err.response?.data?.message || "Failed to load Jobs");
            } finally {
            setLoading(false);
        }
    }

    const nextPagination = () => {
        setPageCount(count => count + 1);
        setIsToggled(!isToggled);
    }

    const backPagination = () => {
        setPageCount(count => count <= 1 ? 1 : count - 1);
        setIsToggled(!isToggled);
    }

    return <>
         <Header />
         <SectionDivider value1="Find Jobs" value2="Find Your Next Opportunity with Kaystaff" search={true} 
         setSearchJobTitle={setSearchJobTitle} 
         setSearchCountry={setSearchCountry}
         handleJobSearch={handleJobSearch}
          />
         <AvailableJobs jobs={jobs} loading={loading} pageCount={pageCount} 
         nextPagination={nextPagination} 
         backPagination={backPagination}
         isToggled={isToggled}
         setIsToggled={setIsToggled}
         />
        <RemoteJobs />
        <Footer />
    </>
}