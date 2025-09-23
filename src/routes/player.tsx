import { Chart } from "chart.js";
import SEO from "../lib/components/seo";
import { useParams } from "@solidjs/router";
import { client2 } from "../lib/api/client";
import { checkIfIsAuthenticated } from "../lib/store/authStore";
import { createEffect, createSignal, Match, Switch } from "solid-js";
import {
  USER_PROFILE,
  USER_WIN_RATE,
  USER_TOTAL_GAMES,
} from "../lib/api/queries";
import {
  // Controllers
  BarController,
  BubbleController,
  DoughnutController,
  LineController,
  PieController,
  PolarAreaController,
  RadarController,
  ScatterController,
  // Elements
  ArcElement,
  BarElement,
  LineElement,
  PointElement,
  // Scales
  CategoryScale,
  LinearScale,
  LogarithmicScale,
  RadialLinearScale,
  TimeScale,
  TimeSeriesScale,
  // Plugins
  Decimation,
  Filler,
  Legend,
  SubTitle,
  Title,
  Tooltip,
} from "chart.js";

Chart.register(
  BarController,
  BubbleController,
  DoughnutController,
  LineController,
  PieController,
  PolarAreaController,
  RadarController,
  ScatterController,
  ArcElement,
  BarElement,
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  LogarithmicScale,
  RadialLinearScale,
  TimeScale,
  TimeSeriesScale,
  Decimation,
  Filler,
  Legend,
  SubTitle,
  Title,
  Tooltip
);

const Player = () => {
  const [data, setData] = createSignal(null);
  const [data2, setData2] = createSignal(null);
  const [data3, setData3] = createSignal(null);
  const [loading, setLoading] = createSignal(false);
  const [viewCharts, setViewCharts] = createSignal(false);

  const params = useParams();

  const fetchData = async () => {
    setLoading(true);

    const variables = {
      id: params.id,
    };

    const variables2 = {
      user_id: params.id,
    };

    try {
      const res = await client2.request(USER_PROFILE, variables);

      // @ts-ignore
      if (res.user) {
        // @ts-ignore
        setData(res.user);
      }

      const res2 = await client2.request(USER_TOTAL_GAMES, variables2);

      // @ts-ignore
      if (res2.totalGamesPlayed) {
        // @ts-ignore
        setData2(res2.totalGamesPlayed);
      }

      const res3 = await client2.request(USER_WIN_RATE, variables2);

      // @ts-ignore
      if (res3.userWinRate) {
        // @ts-ignore
        setData3(res3.userWinRate);
      }
    } catch (error) {
      console.error(
        error.message || "Could not complete request. Something went wrong!"
      );
    } finally {
      setLoading(false);
    }
  };

  const toggleCharts = () => {
      if (viewCharts() === false) {
        setViewCharts(true);
  
        if (data()) {
          try {
            const chartData: any = {
              labels: ["Wins", "Draws", "Losses"],
              datasets: [
                {
                  label: "Wins, draws and losses",
                  data: [data()?.wins, data()?.draws, data()?.losses],
                  backgroundColor: [
                    "rgb(152,251,152)",
                    "rgb(54, 162, 235)",
                    "rgb(255, 99, 132)",
                  ],
                  hoverOffset: 4,
                },
              ],
            };
  
            const ctx: any = document.getElementById("chart_1");
  
            new Chart(ctx, {
              type: "pie",
              data: chartData,
            });
          } catch (error) {
            console.error(
              error.message || "Could not create chart. Something went wrong!"
            );
          }
        }
  
        if (data2()) {
          try {
            const chartData: any = {
              labels: [
                "Total games played",
                "Standard games played",
                "Ranked games played",
              ],
              datasets: [
                {
                  axis: "x",
                  label: "Games played",
                  data: [
                    data2()?.total_games_played,
                    data2()?.total_standard_games_played,
                    data2()?.total_ranked_games_played,
                  ],
                  fill: true,
                  backgroundColor: [
                    "rgba(255, 99, 132, 0.2)",
                    "rgba(255, 205, 86, 0.2)",
                    "rgba(54, 162, 235, 0.2)",
                  ],
                  borderColor: [
                    "rgb(255, 99, 132)",
                    "rgb(255, 205, 86)",
                    "rgb(54, 162, 235)",
                  ],
                  borderWidth: 1,
                },
              ],
            };
  
            const ctx: any = document.getElementById("chart_2");
  
            new Chart(ctx, {
              type: "bar",
              data: chartData,
              options: {
                indexAxis: "x",
              },
            });
          } catch (error) {
            console.error(
              error.message || "Could not create chart. Something went wrong!"
            );
          }
        }
  
        if (data3()) {
          try {
            const chartData: any = {
              labels: [
                "Overall win rate",
                "Standard win rate",
                "Ranked win rate",
              ],
              datasets: [
                {
                  label: "Player win rate (%)",
                  data: [
                    data3()?.general_win_rate,
                    data3()?.standard_win_rate,
                    data3()?.ranked_win_rate,
                  ],
                  backgroundColor: [
                    "rgb(255, 99, 132)",
                    "rgb(75, 192, 192)",
                    "rgb(255, 205, 86)",
                  ],
                },
              ],
            };
  
            const ctx: any = document.getElementById("chart_3");
  
            new Chart(ctx, {
              type: "polarArea",
              data: chartData,
              options: {},
            });
          } catch (error) {
            console.error(
              error.message || "Could not create chart. Something went wrong!"
            );
          }
        }
      } else {
        setViewCharts(false);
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
              <div class="navbar-end">
                <div class="flex gap-2 items-center">
                  <span>View Charts</span>
                  <input
                    type="checkbox"
                    class="toggle toggle-success"
                    checked={viewCharts()}
                    onChange={toggleCharts}
                    disabled
                  />
                </div>
              </div>
            </div>

            <div class="card bg-base-200 shadow-xl rounded-2xl w-full">
              <div class="card-body">
                <div class="flex flex-col justify-center items-center min-h-32">
                  <span class="loading loading-bars loading-xl"></span>
                  <span class="text-center text-xs font-semibold">
                    Loading...
                  </span>
                </div>
              </div>
            </div>

            <div class="card bg-base-200 shadow-xl rounded-2xl w-full mt-8">
              <div class="card-body">
                <div class="flex flex-col justify-center items-center min-h-32">
                  <span class="loading loading-bars loading-xl"></span>
                  <span class="text-center text-xs font-semibold">
                    Loading...
                  </span>
                </div>
              </div>
            </div>

            <div class="card bg-base-200 shadow-xl rounded-2xl w-full mt-8">
              <div class="card-body">
                <div class="flex flex-col justify-center items-center min-h-32">
                  <span class="loading loading-bars loading-xl"></span>
                  <span class="text-center text-xs font-semibold">
                    Loading...
                  </span>
                </div>
              </div>
            </div>

            <div class="card bg-base-200 shadow-xl rounded-2xl w-full my-8">
              <div class="card-body">
                <div class="flex flex-col justify-center items-center min-h-32">
                  <span class="loading loading-bars loading-xl"></span>
                  <span class="text-center text-xs font-semibold">
                    Loading...
                  </span>
                </div>
              </div>
            </div>
          </Match>
          <Match when={loading() === false}>
            <div class="navbar bg-base-200 shadow-xl rounded-2xl px-4 mb-8 mt-4">
              <div class="navbar-start">
                <span class="text-3xl font-semibold">Player Profile 👽</span>
              </div>
              <div class="navbar-end">
                <div class="flex gap-2 items-center">
                  <span>View Charts</span>
                  <input
                    type="checkbox"
                    class="toggle toggle-success"
                    checked={viewCharts()}
                    onChange={toggleCharts}
                  />
                </div>
              </div>
            </div>

            {data() && (
              <>
                <div class="card bg-base-200 shadow-xl rounded-2xl w-full">
                  <div class="card-body">
                    <div class="flex justify-between">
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
                          <p class="text-lg font-semibold">
                            Rank: {data()?.rank}
                          </p>
                          <p class="text-xs font-thin text-gray-500">
                            ID: {data()?.id}
                          </p>
                        </div>
                      </div>

                      {/* ELO Rating */}
                      <div class="mt-4">
                        <div class="badge badge-primary">
                          ELO Rating: {data().elo.toLocaleString("en-US")}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </>
            )}

            {data() && !viewCharts() && (
              <>
                <div class="card bg-base-200 shadow-xl rounded-2xl w-full mt-8">
                  <div class="card-body">
                    <div class="stats text-center">
                      <div class="stat">
                        <div class="stat-title">Wins</div>
                        <div class="stat-value text-success">
                          {data().wins.toLocaleString("en-US")}
                        </div>
                      </div>

                      <div class="stat">
                        <div class="stat-title">Draws</div>
                        <div class="stat-value">
                          {data().draws.toLocaleString("en-US")}
                        </div>
                      </div>

                      <div class="stat">
                        <div class="stat-title">Losses</div>
                        <div class="stat-value text-error">
                          {data().losses.toLocaleString("en-US")}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </>
            )}

            {data() && viewCharts() && (
              <>
                <div class="card bg-base-200 shadow-xl rounded-2xl w-full mt-8">
                  <div class="card-body">
                    <canvas id="chart_1" class="max-h-96"></canvas>
                  </div>
                </div>
              </>
            )}

            {data2() && !viewCharts() && (
              <>
                <div class="card bg-base-200 shadow-xl rounded-2xl w-full mt-8">
                  <div class="card-body">
                    <div class="stats text-center">
                      <div class="stat">
                        <div class="stat-title">Total Games Played</div>
                        <div class="stat-value">
                          {data2()?.total_games_played.toLocaleString("en-US")}
                        </div>
                      </div>

                      <div class="stat">
                        <div class="stat-title">Standard Games Played</div>
                        <div class="stat-value">
                          {data2()?.total_standard_games_played.toLocaleString(
                            "en-US"
                          )}
                        </div>
                      </div>

                      <div class="stat">
                        <div class="stat-title">Ranked Games Played</div>
                        <div class="stat-value">
                          {data2()?.total_ranked_games_played.toLocaleString(
                            "en-US"
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </>
            )}

            {data2() && viewCharts() && (
              <>
                <div class="card bg-base-200 shadow-xl rounded-2xl w-full mt-8">
                  <div class="card-body">
                    <canvas id="chart_2" class="max-h-96"></canvas>
                  </div>
                </div>
              </>
            )}

            {data3() && !viewCharts() && (
              <>
                <div class="card bg-base-200 shadow-xl rounded-2xl w-full my-8">
                  <div class="card-body">
                    <div class="stats text-center">
                      <div class="stat">
                        <div class="stat-title">Overall Win Rate</div>
                        <div class="stat-value">
                          {data3()?.general_win_rate.toLocaleString("en-US")}%
                        </div>
                      </div>

                      <div class="stat">
                        <div class="stat-title">Standard Win Rate</div>
                        <div class="stat-value">
                          {data3()?.standard_win_rate.toLocaleString("en-US")}%
                        </div>
                      </div>

                      <div class="stat">
                        <div class="stat-title">Ranked Win Rate</div>
                        <div class="stat-value">
                          {data3()?.ranked_win_rate.toLocaleString("en-US")}%
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </>
            )}

            {data3() && viewCharts() && (
              <>
                <div class="card bg-base-200 shadow-xl rounded-2xl w-full my-8">
                  <div class="card-body">
                    <canvas id="chart_3" class="max-h-96"></canvas>
                  </div>
                </div>
              </>
            )}
          </Match>
        </Switch>
      </div>
    </>
  );
};

export default Player;
