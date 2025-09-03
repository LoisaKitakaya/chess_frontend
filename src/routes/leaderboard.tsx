import SEO from "../lib/components/seo";
import { client2 } from "../lib/api/client";
import { LEADERBOARD } from "../lib/api/queries";
import { createEffect, createSignal, For, Match, Switch } from "solid-js";
import LoadingComponent from "../lib/components/loading";

const Leaderboard = () => {
  const [data, setData] = createSignal([]);
  const [loading, setLoading] = createSignal(false);

  const fetchData = async () => {
    setLoading(true);

    try {
      const res = await client2.request(LEADERBOARD);

      // @ts-ignore
      if (res.users) {
        // @ts-ignore
        setData(res.users);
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
      <SEO title="Leaderboard" />

      <Switch>
        <Match when={loading() === true}>
          <div class="py-4 px-16">
            <div class="navbar bg-base-200 shadow-xl rounded-2xl px-4 mb-8 mt-4">
              <div class="navbar-start">
                <span class="text-3xl font-semibold">Leaderboard 🗿</span>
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
          <LoadingComponent />
        </Match>
        <Match when={loading() === false && data()}>
          <div class="py-4 px-16">
            <div class="navbar bg-base-200 shadow-xl rounded-2xl px-4 mb-8 mt-4">
              <div class="navbar-start">
                <span class="text-3xl font-semibold">Leaderboard 🗿</span>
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
                        <th>Player</th>
                        <th>Elo Rating</th>
                        <th>Wins</th>
                        <th>Draws</th>
                        <th>Losses</th>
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
                                      src={`https://ui-avatars.com/api/?name=${item?.username}&background=random`}
                                      alt="Avatar Tailwind CSS Component"
                                    />
                                  </div>
                                </div>
                                <div>
                                  <div class="font-bold">
                                    <a
                                      href={`/game/player/${item.id}`}
                                      class="link"
                                    >
                                      {item?.username}
                                    </a>
                                  </div>
                                  <div class="text-sm opacity-50">
                                    {item.rank}
                                  </div>
                                </div>
                              </div>
                            </td>
                            <td>
                              <span class="font-semibold">
                                {item.elo.toLocaleString("en-US")}
                              </span>
                            </td>
                            <td>
                              <span class="font-semibold">{item.wins}</span>
                            </td>
                            <td>
                              <span class="font-semibold">{item.draws}</span>
                            </td>
                            <td>
                              <span class="font-semibold">{item.losses}</span>
                            </td>
                            {/* <th>
                              <a
                                class="btn btn-sm btn-ghost"
                                href={`/game/player/${item.id}`}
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

export default Leaderboard;
