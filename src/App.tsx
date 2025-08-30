import { auth } from "./lib/store/authStore";
import { useNavigate } from "@solidjs/router";
import { theme } from "./lib/store/themeStore";
import PageLayout from "./lib/components/layout";
import { JSX, onMount, type Component } from "solid-js";

const App: Component<{ children?: JSX.Element }> = (props) => {
  onMount(() => {
    document.documentElement.setAttribute("data-theme", theme.activeTheme);

    const navigate = useNavigate();

    if (!auth.isAuthenticated) {
      navigate("/auth/login");
    }
  });

  return (
    <>
      <PageLayout>{props.children}</PageLayout>
    </>
  );
};

export default App;
