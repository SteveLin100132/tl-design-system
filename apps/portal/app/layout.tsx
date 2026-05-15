import "./globals.css";
import type { ReactNode } from "react";

type RootLayoutProps = Readonly<{
  children: ReactNode;
}>;

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="zh-Hant">
      <body suppressHydrationWarning>
        <main>{children}</main>
      </body>
    </html>
  );
}
