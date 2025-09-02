import toast from "solid-toast";
import { Match, Switch } from "solid-js";
import { client2 } from "../lib/api/client";
import { MY_PROFILE } from "../lib/api/queries";
import { createEffect, createSignal } from "solid-js";
import { checkIfIsAuthenticated } from "../lib/store/authStore";
import SEO from "../lib/components/seo";
import LoadingComponent from "../lib/components/loading";

const Profile = () => {
  const [data, setData] = createSignal(null);
  const [loading, setLoading] = createSignal(false);

  const fetchData = async () => {
    setLoading(true);

    try {
      const res = await client2.request(MY_PROFILE);

      // @ts-ignore
      if (res.me) {
        // @ts-ignore
        setData(res.me);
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
      <SEO title="Profile" />

      <div class="py-10 px-16">
        <Switch>
          <Match when={loading() === true}>
            <LoadingComponent />
          </Match>
          <Match when={loading() === false && data()}>
            <div class="card bg-base-200 shadow-xl rounded-2xl">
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

export default Profile;
