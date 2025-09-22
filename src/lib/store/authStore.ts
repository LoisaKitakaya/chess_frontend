import { useNavigate } from "@solidjs/router";
import { createStore } from "solid-js/store";

const [auth, setAuth] = createStore({
  token: localStorage.getItem("token") || null,
  user_id: localStorage.getItem("user_id") || null,
  isAuthenticated: !!localStorage.getItem("token"),
});

const login = (token: string, id: string) => {
  localStorage.setItem("token", token);
  localStorage.setItem("user_id", id);

  setAuth({
    token: token,
    user_id: id,
    isAuthenticated: true,
  });
};

const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user_id");

  setAuth({
    token: null,
    user_id: null,
    isAuthenticated: false,
  });

  document.location.replace("/");
};

const checkIfIsAuthenticated = () => {
  const navigate = useNavigate();

  if (!auth.isAuthenticated) {
    navigate("/auth/signin");
  }
};

export { auth, login, logout, checkIfIsAuthenticated };
