// Your portfolio link lives here, not in Firebase.
const env = import.meta.env;

export const PORTFOLIO = {
  url: env.VITE_PORTFOLIO_URL,
  label: "Portfolio",
  text: "See my work",
  color: "#b5713f",
};
