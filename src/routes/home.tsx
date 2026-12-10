import { A } from "@solidjs/router";
import type { Component } from "solid-js";
import SEO from "../lib/components/seo";

const Home: Component = () => {
  return (
    <>
      <SEO title="Home" />

      <section class="hero min-h-screen relative">
        <div
          class="absolute inset-0 bg-cover bg-center"
          style={{
            "background-image":
              "url('https://images.pexels.com/photos/139392/checkmate-chess-resignation-conflict-139392.jpeg')",
          }}
        >
          <div class="absolute inset-0 bg-black/75"></div>
        </div>

        <div class="hero-content text-center relative z-10 px-4">
          <div class="max-w-md">
            <h1 class="text-5xl font-bold text-white">Chess Master</h1>
            <p class="py-6 text-lg text-white/90">
              Challenge friends or ranked opponents in real time, or sharpen
              your tactics against Stockfish AI.
            </p>
            <div class="flex flex-wrap justify-center gap-4">
              <A href="/game/pvp" class="btn btn-primary">
                Play PvP ⚔️
              </A>
              <A href="/game/pvcomputer" class="btn btn-secondary">
                Play vs Computer 🤖
              </A>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
