import { createEffect, createSignal, Switch, Match, For } from "solid-js";
import { client2 } from "../lib/api/client";
import { ALL_ENDED_GAMES } from "../lib/api/queries";
import SEO from "../lib/components/seo";
import LoadingComponent from "../lib/components/loading";
import { capitalizeFirstLetter } from "../lib/utils/string_methods";

const MatchHistory = () => {
  const [data, setData] = createSignal([]);
  const [loading, setLoading] = createSignal(false);

  const fetchData = async () => {
    setLoading(true);

    try {
      const res = await client2.request(ALL_ENDED_GAMES);

      // @ts-ignore
      if (res.endedGames) {
        // @ts-ignore
        setData(res.endedGames);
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
    fetchData();
  });

  return (
    <>
      <SEO title="Match History" />

      <Switch>
        <Match when={loading() === true}>
          <div class="py-4 px-16">
            <div class="navbar bg-base-200 shadow-xl rounded-2xl px-4 mb-8 mt-4">
              <div class="navbar-start">
                <span class="text-3xl font-semibold">Match History 📜</span>
              </div>
              {/* <div class="navbar-end">
                <button onClick={showModal} class="btn btn-sm btn-accent">
                  New Game
                </button>
              </div> */}
            </div>

            <div class="card bg-base-200 shadow-xl rounded-2xl">
              <div class="card-body">
                <div class="flex flex-col justify-center items-center min-h-96">
                  <span class="loading loading-bars loading-xl"></span>
                  <span class="text-center text-xs font-semibold">
                    Loading...
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Match>
        <Match when={loading() === false && data()}>
          <div class="py-4 px-16">
            <div class="navbar bg-base-200 shadow-xl rounded-2xl px-4 mb-8 mt-4">
              <div class="navbar-start">
                <span class="text-3xl font-semibold">Match History 📜</span>
              </div>
              {/* <div class="navbar-end">
                <button onClick={showModal} class="btn btn-sm btn-accent">
                  New Game
                </button>
              </div> */}
            </div>

            <div class="card bg-base-200 w-full shadow-xl rounded-2xl">
              <div class="card-body">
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
                            <td>
                              <span class="font-semibold">
                                {capitalizeFirstLetter(
                                  item.status
                                ).toUpperCase()}
                              </span>
                            </td>
                            <td>
                              <span class="font-semibold">{item.result}</span>
                            </td>
                            {/* <th>
                              <a
                                class="btn btn-sm btn-ghost"
                                href={`/game/pvp/${item.id}?move=results`}
                              >
                                View ➡
                              </a>
                            </th> */}
                          </tr>
                        )}
                      </For>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </Match>
      </Switch>
    </>
  );
};

export default MatchHistory;
