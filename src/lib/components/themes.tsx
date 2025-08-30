import { For, type Component } from "solid-js";
import { changeTheme, theme } from "../store/themeStore";
import { createSignal } from "solid-js";

const AppThemes: Component = () => {
  const [currentTheme, setCurrentTheme] = createSignal(theme.activeTheme);

  const handleChange = (event: Event) => {
    const newTheme = (event.target as HTMLSelectElement).value;

    setCurrentTheme(newTheme);

    changeTheme(newTheme);
  };

  const daisyUIThemes = [
    "light",
    "dark",
    "cupcake",
    "bumblebee",
    "emerald",
    "corporate",
    "synthwave",
    "retro",
    "cyberpunk",
    "valentine",
    "halloween",
    "garden",
    "forest",
    "aqua",
    "lofi",
    "pastel",
    "fantasy",
    "wireframe",
    "black",
    "luxury",
    "dracula",
    "cmyk",
    "autumn",
    "business",
    "acid",
    "lemonade",
    "night",
    "coffee",
    "winter",
  ];

  return (
    <>
      <fieldset class="fieldset">
        <legend class="fieldset-legend">Themes</legend>
        <select class="select select-sm px-2" onInput={handleChange}>
          <option disabled selected>
            Pick a theme
          </option>
          <For each={daisyUIThemes}>
            {(theme) => (
              <option value={theme} selected={theme === currentTheme()}>
                {theme}
              </option>
            )}
          </For>
        </select>
      </fieldset>
    </>
  );
};

export default AppThemes;
