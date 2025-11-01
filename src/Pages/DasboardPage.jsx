import Dashboard from "../Components/Dashboard";
import useLogout from "../Hooks/useLogout";
import { useNavigate } from "react-router-dom";
import useAdmin from "../Hooks/useAdminCount";

export default function DashboardPage(){
        const { admin, loading, error, refetch } = useAdmin();
        const { logOut } = useLogout();
    
        const token = localStorage.getItem("token");
        const navigate = useNavigate();
    
        if(!token){
            navigate("/login");
        }
        else {
            if(error){
                localStorage.removeItem("token");
                navigate("/login");
            }
        }
    return <>
        <Dashboard logOut={logOut}>
        </Dashboard>
    </>
}