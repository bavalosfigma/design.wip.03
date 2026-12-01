import "./globals.css";
import AgentationDev from "./components/AgentationDev";

export const metadata = {
  title: "Site",
  description: "",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full bg-white">
        {children}
        {process.env.NODE_ENV === "development" && <AgentationDev />}
      </body>
    </html>
  );
}