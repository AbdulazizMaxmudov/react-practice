import { useTheme } from "../context/ThemeContext";

export default function Profile() {
  const { theme } = useTheme();

  return (
    <div>
      <h1>👤 Profile Page</h1>
      <p>Profile page with {theme} theme</p>
    </div>
  );
}
