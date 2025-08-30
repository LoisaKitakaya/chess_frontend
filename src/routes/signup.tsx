import toast from "solid-toast";
import SEO from "../lib/components/seo";
import { client } from "../lib/api/client";
import { useNavigate } from "@solidjs/router";
import { CREATE_USER } from "../lib/api/mutations";
import { createSignal, Match, Switch } from "solid-js";

const SignUp = () => {
  const [username, setUsername] = createSignal("");
  const [password, setPassword] = createSignal("");
  const [confirmPassword, setConfirmPassword] = createSignal("");

  const [loading, setLoading] = createSignal(false);

  const navigate = useNavigate();

  const handelInputChange = (e: Event, setter: any) => {
    const value = (e.target as HTMLSelectElement).value;

    setter(value);
  };

  const handleSubmit = async (e: Event) => {
    e.preventDefault();

    setLoading(true);

    try {
      if (username() === "" || password() === "" || confirmPassword() === "") {
        toast.error("Empty fields are not allowed.");
      } else {
        const variables = {
          username: username(),
          password: password(),
          confirm_password: confirmPassword(),
        };

        const data = await client.request(CREATE_USER, variables);

        // @ts-ignore
        if (data.createUser.success === false) {
          // @ts-ignore
          toast.error(data.createUser.message);
        } else {
          // @ts-ignore
          toast.success(data.createUser.message);

          navigate("/auth/signin");
        }
      }
    } catch (error) {
      toast.error(
        error.message || "Could not complete request. Something went wrong!"
      );
    } finally {
      setUsername("");
      setPassword("");
      setConfirmPassword("");

      setLoading(false);
    }
  };

  return (
    <>
      <SEO title="SIGN UP" />

      <div class="hero min-h-screen">
        <div class="hero-content flex-col lg:flex-row-reverse">
          <div class="card bg-base-200 w-full max-w-sm shrink-0 shadow-2xl">
            <div class="card-body">
              <form onSubmit={handleSubmit}>
                <fieldset class="fieldset">
                  <label class="label">Username</label>
                  <input
                    type="text"
                    class="input"
                    name="username"
                    value={username()}
                    placeholder="Username"
                    onInput={(e) => handelInputChange(e, setUsername)}
                  />
                  <label class="label">Password</label>
                  <input
                    type="password"
                    class="input"
                    name="password"
                    value={password()}
                    placeholder="Password"
                    onInput={(e) => handelInputChange(e, setPassword)}
                  />
                  <label class="label">Confirm Password</label>
                  <input
                    type="password"
                    class="input"
                    name="confirmPassword"
                    value={confirmPassword()}
                    placeholder="Confirm password"
                    onInput={(e) => handelInputChange(e, setConfirmPassword)}
                  />
                  <div>
                    <a class="link link-hover" href="/auth/signin">
                      Sign in to existing account
                    </a>
                  </div>
                  <button type="submit" class="btn btn-success mt-4">
                    <Switch>
                      <Match when={loading() === true}>
                        <span class="loading loading-bars loading-md"></span>
                      </Match>
                      <Match when={loading() === false}>
                        Create New Account
                      </Match>
                    </Switch>
                  </button>
                </fieldset>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SignUp;
