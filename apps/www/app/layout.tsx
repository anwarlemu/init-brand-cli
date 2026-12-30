import type { Metadata } from "next";

import { registryName } from "@www/lib/registry";

import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://init-ds.vercel.app"),
  title: { default: `${registryName} design system`, template: `%s | ${registryName} design system` },
  description: `Colors, type, logos, the thread ribbon, stamps and components for ${registryName} projects.`,
  icons: { icon: [{ url: "/init-ds/logo/favicon.svg", type: "image/svg+xml" }, { url: "/init-ds/icons/favicon-32.png", sizes: "32x32" }], apple: "/init-ds/icons/apple-touch-icon.png" },
};

const THEME = `try{var t=localStorage.getItem("ds-theme");if(t==="dark"||(!t&&matchMedia("(prefers-color-scheme: dark)").matches))document.documentElement.dataset.theme="dark"}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preload" href="/init-ds/fonts/DMSans.woff2" as="font" type="font/woff2" crossOrigin="" />
        <script dangerouslySetInnerHTML={{ __html: THEME }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
