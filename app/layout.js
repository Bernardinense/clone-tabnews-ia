import "./globals.css";

export const metadata = { title: "Dica de uso de IA" };

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
