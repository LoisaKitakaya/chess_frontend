import { useParams } from "@solidjs/router";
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

const VsComputerGame: Component = () => {
  const params = useParams();

  const [game, setGame] = createSignal<GameSummary | null>(null);
  const [loading, setLoading] = createSignal(true);
  const [connected, setConnected] = createSignal(false);

  let socket: Socket | undefined;

  onMount(() => {
    const gameId = params.id;
    if (!gameId) return;

    const loadGame = async () => {
      setLoading(true);
      try {
        const fetched = await api.games.getById(gameId);
        setGame(fetched);
      } catch (err: unknown) {
        toast.error(
          err instanceof ApiError ? err.message : "Failed to load AI game."
        );
      } finally {
        setLoading(false);
      }
    };

    void loadGame();

    socket = createAuthenticatedSocket();
    socket.on("connect", () => setConnected(true));
    socket.on("disconnect", () => setConnected(false));
  });

  onCleanup(() => {
    socket?.disconnect();
  });

  return (
    <>
      <SEO title={`vs Computer | ${params.id ?? "Game"}`} />

      <Show when={!loading()} fallback={<LoadingComponent />}>
        <div class="py-4 px-4 sm:px-8 lg:px-16 max-w-5xl mx-auto">
          <div class="navbar bg-base-200 shadow-lg rounded-2xl px-4 mb-6">
            <div class="navbar-start">
              <h1 class="text-2xl font-semibold">Player vs Computer 🤖</h1>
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
              <div class="alert alert-error">Could not load AI game.</div>
            }
          >
            {(g) => (
              <div class="card bg-base-200 shadow-xl">
                <div class="card-body gap-3">
                  <div class="flex flex-wrap justify-between items-center gap-2">
                    <div>
                      <span class="font-bold">White:</span>{" "}
                      {g().white_player?.username ??
                        `Stockfish Level ${g().ai_level ?? 3}`}
                    </div>
                    <div>
                      <span class="font-bold">Black:</span>{" "}
                      {g().black_player?.username ??
                        `Stockfish Level ${g().ai_level ?? 3}`}
                    </div>
                    <span class="badge badge-primary uppercase">
                      {g().status}
                    </span>
                  </div>
                  <p class="text-sm text-base-content/70">
                    Phase 0 foundation verified. Stockfish UCI engine +
                    interactive Chessground board arrive in Phase 1.
                  </p>
                </div>
              </div>
            )}
          </Show>
        </div>
      </Show>
    </>
  );
};

export default VsComputerGame;
