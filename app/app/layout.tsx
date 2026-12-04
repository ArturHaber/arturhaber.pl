import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Strona w budowie | Artur Haber",
  description: "Pracujemy nad nową stroną. Zapraszamy wkrótce.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pl">
      <body>{children}</body>
    </html>
  );
}
