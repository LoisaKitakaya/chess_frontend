import toast from "solid-toast";
import SEO from "../lib/components/seo";
import { client2 } from "../lib/api/client";
import { useNavigate } from "@solidjs/router";
import { CREATE_NEW_GAME } from "../lib/api/mutations";
import { markdownTutorial } from "../lib/utils/tutorial";
import { ALL_USER_ENDED_AI_GAMES } from "../lib/api/queries";
import { capitalizeFirstLetter } from "../lib/utils/string_methods";
import { createEffect, createSignal, Switch, Match, For } from "solid-js";
import MarkdownRenderer from "../lib/components/markdown";
import { checkIfIsAuthenticated } from "../lib/store/authStore";

const ComputerLobby = () => {
  const [data, setData] = createSignal([]);
  const [loading, setLoading] = createSignal(false);

  const navigate = useNavigate();

  const fetchData = async () => {
    setLoading(true);

    try {
      const res = await client2.request(ALL_USER_ENDED_AI_GAMES);

      // @ts-ignore
      if (res.usersEndedAiGames) {
        // @ts-ignore
        setData(res.usersEndedAiGames);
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
      const res = await client2.request(CREATE_NEW_GAME, variables);

      // @ts-ignore
      if (res.createGame.success === false) {
        // @ts-ignore
        toast.error(res.createGame.message);
      } else {
        setLoading(false);

        // @ts-ignore
        toast.success(res.createGame.message);

        // @ts-ignore
        navigate(`/game/pvai/${res.createGame.id}`);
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
    fetchData();
  });

  return (
    <>
      <SEO title="Play vs AI" />

      <div class="py-4 px-16">
        <div class="navbar bg-base-200 shadow-xl rounded-2xl px-4 mb-8 mt-4">
          <div class="navbar-start">
            <span class="text-3xl font-semibold">vs AI 🤖</span>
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
            <div class="tabs tabs-lift">
              <input
                type="radio"
                name="my_tabs_2"
                class="tab"
                aria-label="vs AI Match History"
                checked
              />
              <div class="tab-content">
                <Switch>
                  <Match when={loading() === true}>
                    <div class="flex flex-col justify-center items-center mx-auto min-h-96">
                      <div class="w-1/2">
                        <span class="loading loading-bars loading-md"></span>
                      </div>
                    </div>
                  </Match>
                  <Match when={loading() === false && data()}>
                    <div>
                      <Switch>
                        <Match when={data().length === 0}>
                          <div class="flex flex-col justify-center items-center mx-auto w-full min-h-96">
                            <div>
                              <p class="text-lg font-light">
                                There is currently no history of previous vs AI
                                games. Create a new game now.
                              </p>
                            </div>
                          </div>
                        </Match>
                        <Match when={data().length > 0}>
                          <div class="overflow-x-auto min-h-96">
                            <table class="table">
                              <thead>
                                <tr>
                                  <th>#</th>
                                  <th>Player 1</th>
                                  <th>Player 2</th>
                                  <th>Game Variant</th>
                                  <th>Game Result</th>
                                  {/* <th></th> */}
                                </tr>
                              </thead>
                              <tbody>
                                <For each={data()}>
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
              <div class="tab-content px-4 py-2">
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
