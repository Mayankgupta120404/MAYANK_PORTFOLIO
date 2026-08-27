import "./globals.css";

export const metadata = {
  title: "Mayank Gupta — Data & Business Analyst",
  description:
    "Portfolio of Mayank Gupta — Data & Business Analyst. KPI systems, growth modeling, and dashboards, from POWERGRID to Zomato Gold.",
  metadataBase: new URL("https://mayankgupta.dev"),
  openGraph: {
    title: "Mayank Gupta — Data & Business Analyst",
    description: "I turn operational noise into decisions leadership can act on.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-ink-900 text-paper font-body antialiased selection:bg-amber selection:text-ink-900">
        {children}
      </body>
    </html>
  );
}
