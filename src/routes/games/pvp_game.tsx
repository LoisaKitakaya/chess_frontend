import { useParams, useSearchParams } from "@solidjs/router";
import type { Socket } from "socket.io-client";
import {
  createSignal,
  onCleanup,
  onMount,
  Show,
  type Component,
} from "solid-js";
import toast from "solid-toast";
import { api } from "../../lib/api/endpoints";
import { ApiError } from "../../lib/api/http";
import LoadingComponent from "../../lib/components/loading";
import SEO from "../../lib/components/seo";
import { createAuthenticatedSocket } from "../../lib/realtime/socket";
import type { GameSummary } from "../../lib/types/api";

const PVPGame: Component = () => {
  const params = useParams();
  const [searchParams, setSearchParams] = useSearchParams();

  const [game, setGame] = createSignal<GameSummary | null>(null);
  const [loading, setLoading] = createSignal(true);
  const [connected, setConnected] = createSignal(false);
  const [lastPong, setLastPong] = createSignal<string | null>(null);

  let socket: Socket | undefined;

  onMount(() => {
    const gameId = params.id;
    if (!gameId) return;

    const initGame = async () => {
      setLoading(true);
      try {
        if (searchParams.move === "join") {
          const joined = await api.games.joinPvp(gameId);
          setGame(joined);
          setSearchParams({ move: "play" });
          toast.success("Joined PvP game!");
        } else {
          const fetched = await api.games.getById(gameId);
          setGame(fetched);
        }
      } catch (err: unknown) {
        toast.error(
          err instanceof ApiError ? err.message : "Failed to load game."
        );
      } finally {
        setLoading(false);
      }
    };

    void initGame();

    socket = createAuthenticatedSocket();
    socket.on("connect", () => setConnected(true));
    socket.on("disconnect", () => setConnected(false));
    socket.on("connect_error", () => {
      setConnected(false);
      toast.error("Real-time connection failed. Check backend server.");
    });
    socket.on("pong", (payload: { sid?: string; ts?: number }) => {
      setLastPong(
        `Authenticated pong (${payload.sid ?? "ok"}) at ${new Date().toLocaleTimeString()}`
      );
    });
  });

  onCleanup(() => {
    socket?.disconnect();
  });

  const handlePing = () => {
    socket?.emit("ping", { ts: Date.now() });
  };

  return (
    <>
      <SEO title={`PvP | ${params.id ?? "Game"}`} />

      <Show when={!loading()} fallback={<LoadingComponent />}>
        <div class="py-4 px-4 sm:px-8 lg:px-16 max-w-5xl mx-auto">
          <div class="navbar bg-base-200 shadow-lg rounded-2xl px-4 mb-6">
            <div class="navbar-start">
              <h1 class="text-2xl font-semibold">PvP Match ⚔️</h1>
            </div>
            <div class="navbar-end gap-2">
              <span
                class={`badge ${connected() ? "badge-success" : "badge-warning"}`}
              >
                {connected() ? "Socket Connected" : "Connecting..."}
              </span>
              <span class="badge badge-info badge-outline font-mono text-xs">
                {params.id}
              </span>
            </div>
          </div>

          <Show
            when={game()}
            fallback={
              <div class="alert alert-error">
                Could not load game details.
              </div>
            }
          >
            {(g) => (
              <div class="card bg-base-200 shadow-xl">
                <div class="card-body gap-4">
                  <div class="flex flex-wrap justify-between items-center gap-2">
                    <div>
                      <span class="font-bold">White:</span>{" "}
                      {g().white_player?.username ?? "Waiting for opponent..."}
                    </div>
                    <div>
                      <span class="font-bold">Black:</span>{" "}
                      {g().black_player?.username ?? "Waiting for opponent..."}
                    </div>
                    <span class="badge badge-primary uppercase">
                      {g().status}
                    </span>
                  </div>

                  <p class="text-sm text-base-content/70">
                    Phase 0 foundation verified (REST + authenticated Socket.IO
                    ready). Interactive chessboard, legal move validation, and
                    live clocks arrive in Phase 1.
                  </p>

                  <div class="flex items-center gap-4">
                    <button
                      type="button"
                      class="btn btn-sm btn-outline"
                      onClick={handlePing}
                      disabled={!connected()}
                    >
                      Test Socket Ping
                    </button>
                    <Show when={lastPong()}>
                      <span class="text-xs text-success font-mono">
                        {lastPong()}
                      </span>
                    </Show>
                  </div>
                </div>
              </div>
            )}
          </Show>
        </div>
      </Show>
    </>
  );
};

export default PVPGame;
