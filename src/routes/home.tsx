import SEO from "../lib/components/seo";

function Home() {
  return (
    <>
      <SEO title="HOME" />

      <section class="hero min-h-screen">
        <div class="hero-content text-center">
          <div class="max-w-md">
            <h1 class="text-5xl font-bold">Chess Masters</h1>
            <p class="py-6 text-lg">
              Welcome to Chess Masters! Challenge your skills against other
              players or test your strategy against our AI. Are you ready to
              make your move?
            </p>
            <div class="flex justify-center space-x-4">
              <a href="/game/pvp" class="btn btn-primary">
                Play PvP ⚔️
              </a>
              <a href="/game/pvai" class="btn btn-secondary">
                Play vs AI 🤖
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
