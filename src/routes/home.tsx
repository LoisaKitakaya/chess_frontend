import SEO from "../lib/components/seo";

function Home() {
  return (
    <>
      <SEO title="HOME" />

      <section class="hero min-h-screen relative">
        {/* Background Image */}
        <div
          class="absolute inset-0 bg-cover bg-center"
          style={{
            "background-image":
              "url('https://images.pexels.com/photos/139392/checkmate-chess-resignation-conflict-139392.jpeg')",
            "background-size": "cover", // Ensures the image covers the entire area
            "background-position": "center", // Centers the image
          }}
        >
          {/* Translucent Overlay */}
          <div class="absolute inset-0 bg-black opacity-75"></div>
        </div>

        <div class="hero-content text-center relative z-10">
          <div class="max-w-md">
            <h1 class="text-5xl font-bold text-white">Chess Masters</h1>
            <p class="py-6 text-lg text-white">
              Welcome to Chess Masters! Challenge your skills against other
              players or test your strategy against our AI. Are you ready to
              make your move?
            </p>
            <div class="flex justify-center space-x-4">
              <a href="/game/pvp" class="btn btn-primary">
                Play PvP ⚔️
              </a>
              <a href="/game/pvcomputer" class="btn btn-primary">
                Play vs Computer 🤖
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
