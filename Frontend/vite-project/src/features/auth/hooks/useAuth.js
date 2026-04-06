import { useContext, useEffect } from "react";
import { AuthContext } from "../auth.context";
import { login, register, logout, getMe } from "../services/auth.api";

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  const { user, setUser, loading, setLoading } = context;

  // ✅ LOGIN
  const handleLogin = async ({ email, password }) => {
    setLoading(true);
    try {
      const data = await login({ email, password });

      if (data.token) {
        // store token
        localStorage.setItem("token", data.token);

        // set user
        setUser(data.user);

        return true; // success
      }

      return false; // failed
    } catch (error) {
      console.error(error);
      return false;
    } finally {
      setLoading(false);
    }
  };

  // ✅ REGISTER
  const handleRegister = async ({ username, email, password }) => {
    setLoading(true);
    try {
      const data = await register({ username, email, password });

      if (data.token) {
        localStorage.setItem("token", data.token);
        setUser(data.user);
        return true;
      }

      return false;
    } catch (error) {
      console.error(error);
      return false;
    } finally {
      setLoading(false);
    }
  };

  // ✅ LOGOUT
  const handleLogout = async () => {
    setLoading(true);
    try {
      await logout();
      localStorage.removeItem("token");
      setUser(null);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  // ✅ GET ME (manual call if needed)
  const fetchUser = async () => {
    setLoading(true);
    try {
      const data = await getMe();

      if (data.user) {
        setUser(data.user);
      } else {
        setUser(null);
      }
    } catch (error) {
      console.error(error);
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
     const getAndSetUser = async () => {
       const data = await getMe();
       setUser(data.user);
       setLoading(false);
     }
     getAndSetUser();
 
 
   }, [])


  return {
    user,
    loading,
    handleLogin,
    handleRegister,
    handleLogout,
    fetchUser,
  };
};