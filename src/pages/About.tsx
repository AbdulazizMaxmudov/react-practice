import { useTheme } from "../context/ThemeContext";

export default function About() {
  const { theme } = useTheme();

  return (
    <div>
      <h1>ℹ️ About Page</h1>
      <p>Theme is: {theme}</p>
    </div>
  );
}
