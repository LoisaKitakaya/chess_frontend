import toast from "solid-toast";
import SEO from "../lib/components/seo";
import { client2 } from "../lib/api/client";
import { useNavigate } from "@solidjs/router";
import { markdownTutorial } from "../lib/utils/tutorial";
import MarkdownRenderer from "../lib/components/markdown";
import { CREATE_NEW_AI_GAME } from "../lib/api/mutations";
import { checkIfIsAuthenticated } from "../lib/store/authStore";
import { capitalizeFirstLetter } from "../lib/utils/string_methods";
import { createEffect, createSignal, Switch, Match, For } from "solid-js";
import {
  ALL_USER_ENDED_AI_GAMES,
  ALL_USERS_ACTIVE_AI_GAMES,
} from "../lib/api/queries";

const ComputerLobby = () => {
  const [activeData, setActiveData] = createSignal([]);
  const [inactiveData, setInactiveData] = createSignal([]);
  const [loading, setLoading] = createSignal(false);

  const navigate = useNavigate();

  const fetchActiveData = async () => {
    setLoading(true);

    try {
      const res = await client2.request(ALL_USERS_ACTIVE_AI_GAMES);

      // @ts-ignore
      if (res.usersActiveAiGames) {
        // @ts-ignore
        setActiveData(res.usersActiveAiGames);
      }
    } catch (error) {
      console.error(
        error.message || "Could not complete request. Something went wrong!"
      );
    } finally {
      setLoading(false);
    }
  };

  const fetchInactiveData = async () => {
    setLoading(true);

    try {
      const res = await client2.request(ALL_USER_ENDED_AI_GAMES);

      // @ts-ignore
      if (res.usersEndedAiGames) {
        // @ts-ignore
        setInactiveData(res.usersEndedAiGames);
      }
    } catch (error) {
      console.error(
        error.message || "Could not complete request. Something went wrong!"
      );
    } finally {
      setLoading(false);
    }
  };

  const createNewGame = async (e: Event) => {
    e.preventDefault();

    setLoading(true);

    const variables = {
      variant: "standard",
      is_ai: true,
    };

    try {
      const res = await client2.request(CREATE_NEW_AI_GAME, variables);

      // @ts-ignore
      if (res.createAiGame.success === false) {
        // @ts-ignore
        toast.error(res.createAiGame.message);
      } else {
        setLoading(false);

        // @ts-ignore
        toast.success(res.createAiGame.message);

        await fetchActiveData();

        // @ts-ignore
        navigate(`/game/pvcomputer/${res.createAiGame.id}?move=play`);
      }
    } catch (error) {
      console.error(
        error.message || "Could not complete request. Something went wrong!"
      );
    } finally {
      setLoading(false);
    }
  };

  createEffect(() => {
    checkIfIsAuthenticated();
    fetchActiveData();
    fetchInactiveData();
  });

  return (
    <>
      <SEO title="Play vs Computer" />

      <div class="py-4 px-16">
        <div class="navbar bg-base-200 shadow-xl rounded-2xl px-4 mb-8 mt-4">
          <div class="navbar-start">
            <span class="text-3xl font-semibold">vs Computer 🤖</span>
          </div>
          <div class="navbar-end">
            <form onsubmit={createNewGame}>
              <button type="submit" class="btn btn-sm btn-accent">
                New Game
              </button>
            </form>
          </div>
        </div>

        <div class="card bg-base-200 w-full shadow-xl rounded-2xl">
          <div class="card-body">
            <div class="tabs tabs-border">
              <input
                type="radio"
                name="my_tabs_2"
                class="tab"
                aria-label="vs Computer Active Matches"
                checked
              />
              <div class="tab-content py-4">
                <Switch>
                  <Match when={loading() === true}>
                    <div class="flex flex-col justify-center items-center mx-auto min-h-96">
                      <div class="w-1/2">
                        <span class="loading loading-bars loading-md"></span>
                      </div>
                    </div>
                  </Match>
                  <Match when={loading() === false && activeData()}>
                    <div>
                      <Switch>
                        <Match when={activeData().length === 0}>
                          <div class="flex flex-col justify-center items-center mx-auto w-full min-h-96">
                            <div>
                              <p class="text-lg font-light">
                                There is currently no active vs Computer games. Create
                                a new game now.
                              </p>
                            </div>
                          </div>
                        </Match>
                        <Match when={activeData().length > 0}>
                          <div class="overflow-x-auto min-h-96">
                            <table class="table">
                              <thead>
                                <tr>
                                  <th>#</th>
                                  <th>Player 1</th>
                                  <th>Player 2</th>
                                  <th>Game Variant</th>
                                  <th></th>
                                  {/* <th></th> */}
                                </tr>
                              </thead>
                              <tbody>
                                <For each={activeData()}>
                                  {(item, index) => (
                                    <tr>
                                      <th>{index() + 1}</th>
                                      <td>
                                        <div class="flex items-center gap-3">
                                          <div class="avatar">
                                            <div class="mask mask-squircle h-12 w-12">
                                              <img
                                                src={`https://ui-avatars.com/api/?name=${item.player1.username}&background=random`}
                                                alt="Avatar Tailwind CSS Component"
                                              />
                                            </div>
                                          </div>
                                          <div>
                                            <div class="font-bold">
                                              <a
                                                href={`/game/player/${item.player1.id}`}
                                                class="link"
                                              >
                                                {item.player1.username}
                                              </a>
                                            </div>
                                            <div class="text-sm opacity-50">
                                              {item.player1.rank}
                                            </div>
                                          </div>
                                        </div>
                                      </td>
                                      <td>
                                        <div class="flex items-center gap-3">
                                          <div class="avatar">
                                            <div class="mask mask-squircle h-12 w-12">
                                              <img
                                                src="https://ui-avatars.com/api/?name=Artificial Intelligence&background=random"
                                                alt="Avatar Tailwind CSS Component"
                                              />
                                            </div>
                                          </div>
                                          <div>
                                            <div class="font-bold">
                                              Computer
                                            </div>
                                            <div class="text-sm opacity-50">
                                              N/A
                                            </div>
                                          </div>
                                        </div>
                                      </td>
                                      <td>
                                        <span class="font-semibold">
                                          {capitalizeFirstLetter(
                                            item.variant
                                          ).toUpperCase()}
                                        </span>
                                      </td>
                                      <td>
                                        <Switch>
                                          <Match
                                            when={
                                              item.player1 !== null &&
                                              item.player2 === null &&
                                              item.status !== "active"
                                            }
                                          >
                                            <button
                                              class="btn btn-sm btn-outline btn-success"
                                              disabled
                                            >
                                              Play Game ♟️
                                            </button>
                                          </Match>
                                          <Match
                                            when={
                                              item.player1 !== null &&
                                              item.player2 === null &&
                                              item.status === "active"
                                            }
                                          >
                                            <a
                                              class="btn btn-sm btn-outline btn-success"
                                              href={`/game/pvcomputer/${item.id}?move=join`}
                                            >
                                              Play Game ♟️
                                            </a>
                                          </Match>
                                        </Switch>
                                      </td>
                                      {/* <th>
                                          <a
                                            class="btn btn-sm btn-warning btn-outline"
                                            href={`/game/pvp/${item.id}?move=spectate`}
                                          >
                                            Watch Game 👀
                                          </a>
                                        </th> */}
                                    </tr>
                                  )}
                                </For>
                              </tbody>
                            </table>
                          </div>
                        </Match>
                      </Switch>
                    </div>
                  </Match>
                </Switch>
              </div>
              <input
                type="radio"
                name="my_tabs_2"
                class="tab"
                aria-label="vs Computer Match History"
              />
              <div class="tab-content py-4">
                <Switch>
                  <Match when={loading() === true}>
                    <div class="flex flex-col justify-center items-center mx-auto min-h-96">
                      <div class="w-1/2">
                        <span class="loading loading-bars loading-md"></span>
                      </div>
                    </div>
                  </Match>
                  <Match when={loading() === false && inactiveData()}>
                    <div>
                      <Switch>
                        <Match when={inactiveData().length === 0}>
                          <div class="flex flex-col justify-center items-center mx-auto w-full min-h-96">
                            <div>
                              <p class="text-lg font-light">
                                There is currently no history of previous vs Computer
                                games. Create a new game now.
                              </p>
                            </div>
                          </div>
                        </Match>
                        <Match when={inactiveData().length > 0}>
                          <div class="overflow-x-auto min-h-96">
                            <table class="table">
                              <thead>
                                <tr>
                                  <th>#</th>
                                  <th>Player 1</th>
                                  <th>Player 2</th>
                                  <th>Game Variant</th>
                                  <th>Game Status</th>
                                  <th>Game Result</th>
                                  {/* <th></th> */}
                                </tr>
                              </thead>
                              <tbody>
                                <For each={inactiveData()}>
                                  {(item, index) => (
                                    <tr>
                                      <th>{index() + 1}</th>
                                      <td>
                                        <div class="flex items-center gap-3">
                                          <div class="avatar">
                                            <div class="mask mask-squircle h-12 w-12">
                                              <img
                                                src={`https://ui-avatars.com/api/?name=${item.player1.username}&background=random`}
                                                alt="Avatar Tailwind CSS Component"
                                              />
                                            </div>
                                          </div>
                                          <div>
                                            <div class="font-bold">
                                              <a
                                                href={`/game/player/${item.player1.id}`}
                                                class="link"
                                              >
                                                {item.player1.username}
                                              </a>
                                            </div>
                                            <div class="text-sm opacity-50">
                                              {item.player1.rank}
                                            </div>
                                          </div>
                                        </div>
                                      </td>
                                      <td>
                                        <div class="flex items-center gap-3">
                                          <div class="avatar">
                                            <div class="mask mask-squircle h-12 w-12">
                                              <img
                                                src="https://ui-avatars.com/api/?name=Artificial Intelligence&background=random"
                                                alt="Avatar Tailwind CSS Component"
                                              />
                                            </div>
                                          </div>
                                          <div>
                                            <div class="font-bold">
                                              Computer
                                            </div>
                                            <div class="text-sm opacity-50">
                                              N/A
                                            </div>
                                          </div>
                                        </div>
                                      </td>
                                      <td>
                                        <span class="font-semibold">
                                          {capitalizeFirstLetter(
                                            item.variant
                                          ).toUpperCase()}
                                        </span>
                                      </td>
                                      <td>
                                        <span class="font-semibold">
                                          {capitalizeFirstLetter(
                                            item.status
                                          ).toUpperCase()}
                                        </span>
                                      </td>
                                      <td>
                                        <span class="font-semibold">
                                          {item.result}
                                        </span>
                                      </td>
                                      {/* <th>
                                          <a
                                            class="btn btn-sm btn-warning btn-outline"
                                            href={`/game/pvp/${item.id}?move=spectate`}
                                          >
                                            Watch Game 👀
                                          </a>
                                        </th> */}
                                    </tr>
                                  )}
                                </For>
                              </tbody>
                            </table>
                          </div>
                        </Match>
                      </Switch>
                    </div>
                  </Match>
                </Switch>
              </div>

              <input
                type="radio"
                name="my_tabs_2"
                class="tab"
                aria-label="Chess Tutorial"
              />
              <div class="tab-content px-4">
                <MarkdownRenderer markdown={markdownTutorial} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ComputerLobby;
