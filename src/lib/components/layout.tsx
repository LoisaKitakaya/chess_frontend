import { JSX, Match, Switch, type Component } from "solid-js";
import AppThemes from "./themes";
import { auth } from "../store/authStore";

const PageLayout: Component<{ children?: JSX.Element }> = (props) => {
  return (
    <>
      <div class="drawer lg:drawer-open">
        <input id="my-drawer-2" type="checkbox" class="drawer-toggle" />
        <div class="drawer-content flex flex-col items-center justify-center">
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
          <div class="bg-base-200 text-base-content min-h-full w-56 flex flex-col justify-between items-start">
            <div class="w-full">
              <ul class="menu p-4 w-full">
                <li>
                  <h2 class="menu-title">Play</h2>
                  <ul>
                    <li>
                      <a class="btn btn-sm btn-accent" href="/game/pvp">
                        PvP Game
                      </a>
                    </li>
                    <br />
                    <li>
                      <a class="btn btn-sm btn-info" href="/game/pvai">
                        Play vs AI
                      </a>
                    </li>
                    <br />
                    <li>
                      <a
                        class="btn btn-sm btn-secondary"
                        href="/game/leaderboard"
                      >
                        Leaderboard
                      </a>
                    </li>
                    <br />
                    <Switch>
                      <Match when={auth.isAuthenticated === false}>
                        <li>
                          <a class="btn btn-sm btn-warning" href="/auth/signin">
                            Sign In
                          </a>
                        </li>
                      </Match>
                      <Match when={auth.isAuthenticated === true}>
                        <li>
                          <a
                            class="btn btn-sm btn-success"
                            href="/auth/profile"
                          >
                            Profile
                          </a>
                        </li>
                      </Match>
                    </Switch>
                  </ul>
                </li>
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
