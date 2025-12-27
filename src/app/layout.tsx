import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import { createClient } from "@/utils/supabase/server";

export const metadata: Metadata = {
  title: "MOZKAN Bets - Profesyonel İddaa Analizleri",
  description: "Günlük maç analizleri, banko kuponlar ve yapay zeka destekli tahminler.",
};


import { ThemeProvider } from "@/components/ThemeProvider";

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  return (
    <html lang="tr">
      <body>
        <ThemeProvider>
          <Navbar user={user} />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
