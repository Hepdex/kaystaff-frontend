import { useNavigate } from "react-router-dom";


export default function useLogout() {

  const navigate = useNavigate();

  const logOut = async () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return { logOut };
}
