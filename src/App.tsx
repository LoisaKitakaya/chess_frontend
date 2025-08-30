import { Toaster } from "solid-toast";
import { theme } from "./lib/store/themeStore";
import PageLayout from "./lib/components/layout";
import { JSX, onMount, type Component } from "solid-js";

const App: Component<{ children?: JSX.Element }> = (props) => {
  onMount(() => {
    document.documentElement.setAttribute("data-theme", theme.activeTheme);
  });

  return (
    <>
      <PageLayout>{props.children}</PageLayout>

      <Toaster position="top-right" />
    </>
  );
};

export default App;
