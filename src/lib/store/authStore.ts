import { createStore } from "solid-js/store";

const [auth, setAuth] = createStore({
  token: localStorage.getItem("token") || null,
  isAuthenticated: !!localStorage.getItem("token"),
});

const login = (token: string) => {
  localStorage.setItem("token", token);

  setAuth({
    token: token,
    isAuthenticated: true,
  });
};

const logout = () => {
  localStorage.removeItem("token");

  setAuth({
    token: null,
    isAuthenticated: false,
  });
};

export { auth, login, logout };
