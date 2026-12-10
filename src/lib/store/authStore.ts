import { createStore } from "solid-js/store";
import type { UserSummary } from "../types/api";

interface AuthState {
  token: string | null;
  userId: string | null;
  username: string | null;
  isAuthenticated: boolean;
}

const initialToken = localStorage.getItem("token");

const [auth, setAuth] = createStore<AuthState>({
  token: initialToken,
  userId: localStorage.getItem("user_id"),
  username: localStorage.getItem("username"),
  isAuthenticated: Boolean(initialToken),
});

export function login(token: string, user: Pick<UserSummary, "id" | "username">): void {
  localStorage.setItem("token", token);
  localStorage.setItem("user_id", user.id);
  localStorage.setItem("username", user.username);

  setAuth({
    token,
    userId: user.id,
    username: user.username,
    isAuthenticated: true,
  });
}

export function logout(): void {
  localStorage.removeItem("token");
  localStorage.removeItem("user_id");
  localStorage.removeItem("username");

  setAuth({
    token: null,
    userId: null,
    username: null,
    isAuthenticated: false,
  });
}

export { auth };
