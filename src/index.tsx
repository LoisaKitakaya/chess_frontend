/* @refresh reload */
import { render } from "solid-js/web";
import { MetaProvider } from "@solidjs/meta";
import { Route, Router } from "@solidjs/router";

import "./index.css";

const root = document.getElementById("root");

if (import.meta.env.DEV && !(root instanceof HTMLElement)) {
  throw new Error(
    "Root element not found. Did you forget to add it to your index.html? Or maybe the id attribute got misspelled?"
  );
}

import App from "./App";
import { GuestOnlyRoute, ProtectedRoute } from "./lib/components/RouteGuards";
import Home from "./routes/home";
import Login from "./routes/login";
import SignUp from "./routes/signup";
import Profile from "./routes/profile";
import Leaderboard from "./routes/leaderboard";
import Player from "./routes/player";
import PVPLobby from "./routes/pvp_lobby";
import ComputerLobby from "./routes/computer_lobby";
import MatchHistory from "./routes/match_history";
import PVPGame from "./routes/games/pvp_game";
import VsComputerGame from "./routes/games/vs_computer_game";
import GameReplay from "./routes/games/game_replay";
import NotFound from "./routes/not_found";

render(
  () => (
    <MetaProvider>
      <Router root={App}>
        <Route path="/" component={Home} />
        <Route
          path="/auth/signin"
          component={() => (
            <GuestOnlyRoute>
              <Login />
            </GuestOnlyRoute>
          )}
        />
        <Route
          path="/auth/signup"
          component={() => (
            <GuestOnlyRoute>
              <SignUp />
            </GuestOnlyRoute>
          )}
        />
        <Route
          path="/auth/profile"
          component={() => (
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          )}
        />
        <Route path="/game/leaderboard" component={Leaderboard} />
        <Route path="/game/history" component={MatchHistory} />
        <Route path="/game/replay/:id" component={GameReplay} />
        <Route path="/game/player/:id" component={Player} />
        <Route
          path="/game/pvp"
          component={() => (
            <ProtectedRoute>
              <PVPLobby />
            </ProtectedRoute>
          )}
        />
        <Route
          path="/game/pvcomputer"
          component={() => (
            <ProtectedRoute>
              <ComputerLobby />
            </ProtectedRoute>
          )}
        />
        <Route
          path="/game/pvp/:id"
          component={() => (
            <ProtectedRoute>
              <PVPGame />
            </ProtectedRoute>
          )}
        />
        <Route
          path="/game/pvcomputer/:id"
          component={() => (
            <ProtectedRoute>
              <VsComputerGame />
            </ProtectedRoute>
          )}
        />
        <Route path="*404" component={NotFound} />
      </Router>
    </MetaProvider>
  ),
  root!
);
