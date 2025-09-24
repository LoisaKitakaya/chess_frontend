import { useParams } from "@solidjs/router";
import SEO from "../../lib/components/seo";

const VsComputerGame = () => {
  const params = useParams();

  return (
    <>
      <SEO title={`vs Computer | Game ID: ${params.id}`} />

      <div class="py-4 px-16">
        <div class="navbar bg-base-200 shadow-xl rounded-2xl px-4 mb-8 mt-4">
          <div class="navbar-start">
            <span class="text-3xl font-semibold">vs Computer 🤖</span>
          </div>
          <div class="navbar-end">
            <span>
              <div class="badge badge-soft badge-info">
                Game ID: {params.id}
              </div>
            </span>
          </div>
        </div>
      </div>
    </>
  );
};

export default VsComputerGame;
