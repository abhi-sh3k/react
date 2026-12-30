import { useContext } from "react";
import { ThemeContext } from "./ThemeContext";

export default function Content() {
  const { theme } = useContext(ThemeContext);

  const themeStyles = {
    light: 'bg-white text-black',
    dark: 'bg-black text-white',
};

  return (
    <main className={`p-2 rounded-sm min-h-[50px] ${themeStyles[theme] || themeStyles.light}`}>
      <h1>Hello, World!</h1>
      <p>This text changes color automatically using useContext.</p>
    </main>
  );
}