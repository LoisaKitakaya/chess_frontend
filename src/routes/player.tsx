import SEO from "../lib/components/seo";
import { useParams } from "@solidjs/router";
import { client2 } from "../lib/api/client";
import { USER_PROFILE } from "../lib/api/queries";
import { checkIfIsAuthenticated } from "../lib/store/authStore";
import { createEffect, createSignal, Match, Switch } from "solid-js";

const Player = () => {
  const [data, setData] = createSignal(null);
  const [loading, setLoading] = createSignal(false);

  const params = useParams();

  const fetchData = async () => {
    setLoading(true);

    const variables = {
      id: params.id,
    };

    try {
      const res = await client2.request(USER_PROFILE, variables);

      // @ts-ignore
      if (res.user) {
        // @ts-ignore
        setData(res.user);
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
      <SEO title="Player Profile" />

      <div class="py-4 px-16">
        <Switch>
          <Match when={loading() === true}>
            <div class="navbar bg-base-200 shadow-xl rounded-2xl px-4 mb-8 mt-4">
              <div class="navbar-start">
                <span class="text-3xl font-semibold">Player Profile 👽</span>
              </div>
              {/* <div class="navbar-end">
                <button onClick={showModal} class="btn btn-sm btn-accent">
                  New Game
                </button>
              </div> */}
            </div>

            <div class="card bg-base-200 shadow-xl rounded-2xl w-full">
              <div class="card-body">
                <div class="flex flex-col justify-center items-center min-h-72">
                  <span class="loading loading-bars loading-xl"></span>
                  <span class="text-center text-xs font-semibold">
                    Loading...
                  </span>
                </div>
              </div>
            </div>
          </Match>
          <Match when={loading() === false && data()}>
            <div class="navbar bg-base-200 shadow-xl rounded-2xl px-4 mb-8 mt-4">
              <div class="navbar-start">
                <span class="text-3xl font-semibold">Player Profile 👽</span>
              </div>
              {/* <div class="navbar-end">
                <button onClick={showModal} class="btn btn-sm btn-accent">
                  New Game
                </button>
              </div> */}
            </div>

            <div class="card bg-base-200 shadow-xl rounded-2xl w-full">
              <div class="card-body">
                <div class="flex items-center gap-4">
                  <div class="avatar">
                    <div class="w-24 rounded-full">
                      <img
                        src={`https://ui-avatars.com/api/?name=${
                          data()?.username
                        }&background=random`}
                        alt="User Avatar"
                      />
                    </div>
                  </div>

                  <div class="flex-grow">
                    <h2 class="card-title">{data()?.username}</h2>
                    <p class="text-lg font-semibold">Rank: {data()?.rank}</p>
                    <p class="text-xs font-thin text-gray-500">
                      ID: {data()?.id}
                    </p>
                  </div>
                </div>

                {/* DaisyUI Stats Component */}
                <div class="stats mt-4">
                  <div class="stat">
                    <div class="stat-title">Wins</div>
                    <div class="stat-value text-success">{data().wins}</div>
                  </div>

                  <div class="stat">
                    <div class="stat-title">Draws</div>
                    <div class="stat-value">{data().draws}</div>
                  </div>

                  <div class="stat">
                    <div class="stat-title">Losses</div>
                    <div class="stat-value text-error">{data().losses}</div>
                  </div>
                </div>

                {/* ELO Rating */}
                <div class="mt-4">
                  <div class="badge badge-primary badge-xl">
                    ELO Rating: {data().elo}
                  </div>
                </div>
              </div>
            </div>
          </Match>
        </Switch>
      </div>
    </>
  );
};

export default Player;
