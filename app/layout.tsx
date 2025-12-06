import type { Metadata } from "next";
import "@/app/components/ui/global.scss";
import { QueryProvider } from "@/app/providers/QueryProvider";
import StoreInitializer from "./store/StoreInitializer";
import { Navbar } from "@/app/components/layout/Navbar";

export const metadata: Metadata = {
  title: "Weather App",
  description: "Weather App",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <QueryProvider>
          <StoreInitializer />
          <Navbar />
          <main>{children}</main>
        </QueryProvider>
      </body>
    </html>
  );
}
