import { useUser } from "@clerk/clerk-react";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const RedirectHandler = () => {
  const { user, isSignedIn, isLoaded } = useUser(); 
  const navigate = useNavigate();

  useEffect(() => {
 
    if (isSignedIn && isLoaded && user) {
      const email = user.emailAddresses?.[0]?.emailAddress;

      if (email === "jeevantheprodreamer24@gmail.com") {
        navigate("/adminhandle");
      } else if (email) {
        navigate("/main");
      }
    }
  }, [isSignedIn, isLoaded, user, navigate]);

  return <div className="min-h-screen flex items-center justify-center">Redirecting...</div>;
};

export default RedirectHandler;
