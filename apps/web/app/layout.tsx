import type { ReactNode } from "react";

export const metadata = {
  title: "Valencia Toastmasters",
  description: "Valencia Toastmasters design system site.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
