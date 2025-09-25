import toast from "solid-toast";
import { io } from "socket.io-client";
import SEO from "../../lib/components/seo";
import { client2 } from "../../lib/api/client";
import { createSignal, createEffect } from "solid-js";
import { JOIN_NEW_GAME } from "../../lib/api/mutations";
import { useParams, useSearchParams } from "@solidjs/router";

const PVPGame = () => {
  const params = useParams();

  const [searchParams, setSearchParams] = useSearchParams();

  const [loading, setLoading] = createSignal(false);

  const socket = io("http://127.0.0.1:8000");

  socket.connect();

  const ping = () => {
    socket.emit("ping", { id: socket.id });
  }

  socket.on("pong", (args) => {
    console.log(args)
  })

  const joinGame = async () => {
    setLoading(true);

    try {
      const variables = {
        game_id: params.id,
      };

      const data = await client2.request(JOIN_NEW_GAME, variables);

      // @ts-ignore
      if (data.joinPvpGame.success === false) {
        // @ts-ignore
        toast.error(data.joinPvpGame.message);
      } else {
        // @ts-ignore
        toast.success(data.joinPvpGame.message);
      }
    } catch (error) {
      toast.error(
        error.message || "Could not complete request. Something went wrong!"
      );
    } finally {
      setSearchParams({ move: "play" });

      setLoading(false);
    }
  };

  createEffect(() => {
    if (searchParams.move === "join") joinGame();
  });

  return (
    <>
      <SEO title={`PvP | Game ID: ${params.id}`} />

      <div class="py-4 px-16">
        <div class="navbar bg-base-200 shadow-xl rounded-2xl px-4 mb-8 mt-4">
          <div class="navbar-start">
            <span class="text-3xl font-semibold">PvP ⚔️</span>
          </div>
          <div class="navbar-end">
            <span>
              <div class="badge badge-soft badge-info">
                Game ID: {params.id}
              </div>
            </span>
          </div>
        </div>

        <button class="btn" onClick={ping}>Ping</button>
      </div>
    </>
  );
};

export default PVPGame;
