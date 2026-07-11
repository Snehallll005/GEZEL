import { useCallback, useMemo, useState } from "react";
import api from "../api/api";
import AuthContext from "./AuthContext";

const readStoredUser = () => {
  try {
    const storedUser = localStorage.getItem("gezel_user");

    return storedUser ? JSON.parse(storedUser) : null;
  } catch {
    localStorage.removeItem("gezel_user");
    return null;
  }
};

const extractAuthData = (responseData) => {
  const payload = responseData?.data || responseData;

  return {
    token:
      payload?.token ||
      payload?.accessToken ||
      responseData?.token ||
      responseData?.accessToken,

    user: payload?.user || responseData?.user,
  };
};

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(readStoredUser);
  const [loading, setLoading] = useState(false);

  const saveSession = useCallback(({ token, user: authenticatedUser }) => {
    if (!token || !authenticatedUser) {
      throw new Error("Invalid authentication response from server.");
    }

    localStorage.setItem("gezel_token", token);
    localStorage.setItem(
      "gezel_user",
      JSON.stringify(authenticatedUser),
    );

    setUser(authenticatedUser);
  }, []);

  const login = useCallback(
    async (credentials) => {
      setLoading(true);

      try {
        const response = await api.post("/auth/login", credentials);

        const authData = extractAuthData(response.data);

        saveSession(authData);

        return authData;
      } finally {
        setLoading(false);
      }
    },
    [saveSession],
  );

  const register = useCallback(
    async (formData) => {
      setLoading(true);

      try {
        const response = await api.post("/auth/register", formData);

        const authData = extractAuthData(response.data);

        saveSession(authData);

        return authData;
      } finally {
        setLoading(false);
      }
    },
    [saveSession],
  );

  const logout = useCallback(() => {
    localStorage.removeItem("gezel_token");
    localStorage.removeItem("gezel_user");

    setUser(null);
  }, []);

  const value = useMemo(
    () => ({
      user,
      loading,
      isAuthenticated: Boolean(
        user && localStorage.getItem("gezel_token"),
      ),
      login,
      register,
      logout,
    }),
    [user, loading, login, register, logout],
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}