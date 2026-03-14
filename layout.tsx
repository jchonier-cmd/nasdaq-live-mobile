import "./globals.css";

export const metadata = {
  title: "NASDAQ Live",
  description: "Page mobile live Nasdaq",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}