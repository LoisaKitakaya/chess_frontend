import toast from "solid-toast";
import SEO from "../lib/components/seo";
import { client2 } from "../lib/api/client";
import { useNavigate } from "@solidjs/router";
import { CREATE_NEW_PVP_GAME } from "../lib/api/mutations";
import { capitalizeFirstLetter } from "../lib/utils/string_methods";
import { auth, checkIfIsAuthenticated } from "../lib/store/authStore";
import { createEffect, createSignal, For, Match, Show, Switch } from "solid-js";
import { ALL_ACTIVE_GAMES, ALL_USER_ENDED_PVP_GAMES } from "../lib/api/queries";

const PVPLobby = () => {
  const [activeData, setActiveData] = createSignal([]);
  const [inactiveData, setInactiveData] = createSignal([]);
  const [loading, setLoading] = createSignal(false);

  const [variant, setVariant] = createSignal("ranked");

  const navigate = useNavigate();

  const handleChange = (e: Event, setter: any) => {
    const value = (e.target as HTMLSelectElement).value;

    setter(value);
  };

  const fetchActiveData = async () => {
    setLoading(true);

    try {
      const res = await client2.request(ALL_ACTIVE_GAMES);

      // @ts-ignore
      if (res.activeGames) {
        // @ts-ignore
        setActiveData(res.activeGames);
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
      const res = await client2.request(ALL_USER_ENDED_PVP_GAMES);

      // @ts-ignore
      if (res.usersEndedPvpGames) {
        // @ts-ignore
        setInactiveData(res.usersEndedPvpGames);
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
      variant: variant(),
    };

    try {
      const res = await client2.request(CREATE_NEW_PVP_GAME, variables);

      // @ts-ignore
      if (res.createPvpGame.success === false) {
        // @ts-ignore
        toast.error(res.createPvpGame.message);
      } else {
        setLoading(false);

        // @ts-ignore
        toast.success(res.createPvpGame.message);

        hideModal();

        await fetchActiveData();

        // @ts-ignore
        navigate(`/game/pvp/${res.createPvpGame.id}?move=play`);
      }
    } catch (error) {
      console.error(
        error.message || "Could not complete request. Something went wrong!"
      );
    } finally {
      setLoading(false);

      hideModal();

      await fetchActiveData();
    }
  };

  const showModal = () => {
    const modal = document.getElementById("pvp_game_lobby_modal");

    // @ts-ignore
    modal.show();
  };

  const hideModal = () => {
    const modal = document.getElementById("pvp_game_lobby_modal");

    // @ts-ignore
    modal.close();
  };

  createEffect(() => {
    checkIfIsAuthenticated();
    fetchActiveData();
    fetchInactiveData();
  });

  return (
    <>
      <SEO title="Play PvP" />

      <div class="py-4 px-16">
        <div class="navbar bg-base-200 shadow-xl rounded-2xl px-4 mb-8 mt-4">
          <div class="navbar-start">
            <span class="text-3xl font-semibold">PvP ⚔️</span>
          </div>
          <div class="navbar-end">
            <button onClick={showModal} class="btn btn-sm btn-accent">
              New Game
            </button>
          </div>
        </div>

        <div class="card bg-base-200 w-full shadow-xl rounded-2xl">
          <div class="card-body">
            <div class="tabs tabs-border">
              <input
                type="radio"
                name="my_tabs_2"
                class="tab"
                aria-label="PvP Active Matches"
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
                                There are currently no games you can join. Try
                                again later.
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
                                        <Switch>
                                          <Match when={!item.player2}>
                                            <span class="font-light badge badge-neutral">
                                              Waiting for P2
                                            </span>
                                          </Match>
                                          <Match when={item.player2}>
                                            <div class="flex items-center gap-3">
                                              <div class="avatar">
                                                <div class="mask mask-squircle h-12 w-12">
                                                  <img
                                                    src={`https://ui-avatars.com/api/?name=${item.player2.username}&background=random`}
                                                    alt="Avatar Tailwind CSS Component"
                                                  />
                                                </div>
                                              </div>
                                              <div>
                                                <div class="font-bold">
                                                  <a
                                                    href={`/game/player/${item.player2.id}`}
                                                    class="link"
                                                  >
                                                    {item.player2.username}
                                                  </a>
                                                </div>
                                                <div class="text-sm opacity-50">
                                                  {item.player2.rank}
                                                </div>
                                              </div>
                                            </div>
                                          </Match>
                                        </Switch>
                                      </td>
                                      <td>
                                        <span class="font-semibold">
                                          {capitalizeFirstLetter(
                                            item.variant
                                          ).toUpperCase()}
                                        </span>
                                      </td>
                                      <th>
                                        <Switch>
                                          <Match
                                            when={
                                              item.player1 !== null &&
                                              item.player2 !== null &&
                                              item.status === "active"
                                            }
                                          >
                                            <a
                                              class="btn btn-sm btn-outline btn-success"
                                              href={`/game/pvp/${item.id}?move=play`}
                                            >
                                              Play Game ♟️
                                            </a>
                                          </Match>
                                          <Match
                                            when={
                                              item.player1 === null ||
                                              item.player2 === null
                                            }
                                          >
                                            {item.player1.id !==
                                              auth.user_id && (
                                              <a
                                                class="btn btn-sm btn-outline btn-success"
                                                href={`/game/pvp/${item.id}?move=join`}
                                              >
                                                Join Game ♟️
                                              </a>
                                            )}

                                            {item.player1.id ===
                                              auth.user_id && (
                                              <a
                                                class="btn btn-sm btn-outline btn-success"
                                                href={`/game/pvp/${item.id}?move=play`}
                                              >
                                                Play Game ♟️
                                              </a>
                                            )}
                                          </Match>
                                        </Switch>
                                      </th>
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
                aria-label="PvP Match History"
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
                                There is currently no history of previous PVP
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
                                                src={`https://ui-avatars.com/api/?name=${item.player2.username}&background=random`}
                                                alt="Avatar Tailwind CSS Component"
                                              />
                                            </div>
                                          </div>
                                          <div>
                                            <div class="font-bold">
                                              <a
                                                href={`/game/player/${item.player2.id}`}
                                                class="link"
                                              >
                                                {item.player2.username}
                                              </a>
                                            </div>
                                            <div class="text-sm opacity-50">
                                              {item.player2.rank}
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
            </div>
          </div>
        </div>
      </div>

      {/* modal */}

      <dialog id="pvp_game_lobby_modal" class="modal">
        <div class="modal-box">
          <form method="dialog">
            <button class="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">
              X
            </button>
          </form>

          <h3 class="text-lg font-bold">Create A New Game</h3>

          <form onSubmit={createNewGame}>
            <fieldset class="fieldset w-full mt-8 mb-4">
              <label class="label">Game Variant</label>
              <select
                name="variant"
                class="select w-full"
                onInput={(e) => handleChange(e, setVariant)}
              >
                <option value="ranked" selected>
                  Ranked
                </option>
                <option value="standard">Standard</option>
              </select>

              <button type="submit" class="btn btn-success w-full mt-4">
                Create
              </button>
            </fieldset>
          </form>

          <p class="py-4 text-xs font-thin italic">
            Press <strong>ESC</strong> key or click the <strong>X</strong>{" "}
            button to close
          </p>
        </div>

        <form method="dialog" class="modal-backdrop">
          <button>close</button>
        </form>
      </dialog>
    </>
  );
};

export default PVPLobby;
