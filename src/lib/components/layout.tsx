import AppThemes from "./themes";
import { auth, logout } from "../store/authStore";
import { JSX, Match, Switch, type Component } from "solid-js";

const PageLayout: Component<{ children?: JSX.Element }> = (props) => {
  return (
    <>
      <div class="drawer lg:drawer-open">
        <input id="my-drawer-2" type="checkbox" class="drawer-toggle" />
        <div class="drawer-content">
          {props.children}
          <label
            for="my-drawer-2"
            class="btn btn-primary drawer-button lg:hidden"
          >
            Open drawer
          </label>
        </div>
        <div class="drawer-side">
          <label
            for="my-drawer-2"
            aria-label="close sidebar"
            class="drawer-overlay"
          ></label>
          <div class="bg-base-300 text-base-content min-h-full w-48 flex flex-col justify-between items-start">
            <div class="w-full">
              <ul class="menu p-4 w-full">
                <li>
                  <a class="btn btn-sm btn-info" href="/">
                    Home 🏠
                  </a>
                </li>
                <br />
                <li>
                  <a class="btn btn-sm btn-primary" href="/game/pvp">
                    Play PvP ⚔️
                  </a>
                </li>
                <br />
                <li>
                  <a class="btn btn-sm btn-primary" href="/game/pvcomputer">
                    Play vs Computer 🤖
                  </a>
                </li>
                <br />
                <li>
                  <a class="btn btn-sm btn-secondary" href="/game/leaderboard">
                    Leaderboard 🗿
                  </a>
                </li>
                <br />
                <li>
                  <a class="btn btn-sm btn-secondary" href="/game/history">
                    Match History 📜
                  </a>
                </li>
                <Switch>
                  <Match when={auth.isAuthenticated === false}>
                    <div class="divider"></div>
                    <li>
                      <a class="btn btn-sm btn-warning" href="/auth/signin">
                        Sign In 🖋
                      </a>
                    </li>
                  </Match>
                  <Match when={auth.isAuthenticated === true}>
                    <br />
                    <li>
                      <a class="btn btn-sm btn-success" href="/auth/profile">
                        Profile 🛠
                      </a>
                    </li>
                    <div class="divider"></div>
                    <li>
                      <button class="btn btn-sm btn-error" onClick={logout}>
                        Log Out 🧨
                      </button>
                    </li>
                  </Match>
                </Switch>
              </ul>
            </div>

            <div class=" w-full p-4">
              <AppThemes />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default PageLayout;
