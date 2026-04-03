import { useContext, useEffect } from "react";
import { context } from "../main";
import { Navigate } from "react-router-dom";
import { toast } from "react-toastify";
import axios from "axios";

function Home() {
  const {
    isAuthenticated,
    user,
    setUser,
    setIsAuthenticated,
    loading,
    setLoading,
  } = useContext(context);

  useEffect(() => {
    axios
      .get("http://localhost:4000/api/v1/user/me", {
        withCredentials: true,
      })
      .then((res) => {
        console.log("inside the useEffect!");
        setIsAuthenticated(true);
        console.log("here is the user returned: ", res.data.user);

        setUser(res.data.user);
        setLoading(false);
      })
      .catch((error) => {
        setIsAuthenticated(false);
        setLoading(false);
        console.log(error);
      });
  }, []);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }

  const logout = () => {
    axios
      .get("http://localhost:4000/api/v1/user/logout", {
        withCredentials: true,
      })
      .then((res) => {
        toast.success(res.data.message);
        setUser(null);
        setIsAuthenticated(false);
      })
      .catch((error) => {
        toast.error(error.response?.data?.message || error.message);
        console.error(error);
      });
  };

  return (
    <div>
      <h1>Welcome to the Home Page! {user.name}</h1>
      <p>You are successfully logged in.</p>
      <p>phone: {user.phone}</p>
      <p>email: {user.email}</p>
      <br />
      <br />
      <button onClick={logout}>Logout</button>
    </div>
  );
}

export default Home;
