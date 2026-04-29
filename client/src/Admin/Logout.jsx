import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Logout() {
  const navigate = useNavigate();

  useEffect(() => {
  
    localStorage.removeItem("token");
    localStorage.removeItem("userData");

    navigate("/");
  }, [navigate]);

  return <div>Logging out...</div>;
}

export default Logout;