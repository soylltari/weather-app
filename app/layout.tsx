import type { Metadata } from "next";
import { QueryProvider } from "@/app/providers/QueryProvider";
import StoreInitializer from "./store/StoreInitializer";
import "./global.scss";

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
          {children}
        </QueryProvider>
      </body>
    </html>
  );
}
