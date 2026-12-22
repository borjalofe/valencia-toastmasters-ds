import { Button } from "@vtm/ui";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata = {
  title: "Valencia Toastmasters",
  description: "Valencia Toastmasters design system site.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header>
          <h1>Valencia Toastmasters</h1>
          <Button>Join us</Button>
        </header>
        {children}
      </body>
    </html>
  );
}
