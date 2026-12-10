import { createEffect, createSignal, Show, type Component } from "solid-js";
import toast from "solid-toast";
import { api } from "../lib/api/endpoints";
import { ApiError } from "../lib/api/http";
import LoadingComponent from "../lib/components/loading";
import PlayerStatsView from "../lib/components/PlayerStatsView";
import SEO from "../lib/components/seo";
import type { UserStatsResponse } from "../lib/types/api";

const Profile: Component = () => {
  const [stats, setStats] = createSignal<UserStatsResponse | null>(null);
  const [loading, setLoading] = createSignal(true);
  const [error, setError] = createSignal<string | null>(null);

  createEffect(() => {
    const loadProfile = async () => {
      setLoading(true);
      setError(null);
      try {
        const me = await api.auth.me();
        const userStats = await api.users.stats(me.id);
        setStats(userStats);
      } catch (err: unknown) {
        const msg =
          err instanceof ApiError ? err.message : "Failed to load profile.";
        setError(msg);
        toast.error(msg);
      } finally {
        setLoading(false);
      }
    };

    void loadProfile();
  });

  return (
    <>
      <SEO title="Profile" />
      <Show when={!loading()} fallback={<LoadingComponent />}>
        <Show
          when={stats()}
          fallback={
            <div class="p-8 text-center">
              <p class="text-error">{error() ?? "Profile unavailable."}</p>
            </div>
          }
        >
          {(data) => <PlayerStatsView heading="My Profile" stats={data()} />}
        </Show>
      </Show>
    </>
  );
};

export default Profile;
