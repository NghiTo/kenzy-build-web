import type { Metadata } from "next";
import { SITE_METADATA } from "@/constants";
import { fontVariables } from "@/styles/fonts";
import Providers from "@/styles/Providers";

export const metadata: Metadata = {
  title: SITE_METADATA.title,
  description: SITE_METADATA.description,
};

// Root layout is the only place allowed to render <html>/<body> directly (required by Next.js).
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning: Chrome on iOS adds its own attribute (__gcrremoteframetoken) before React loads.
    <html lang={SITE_METADATA.lang} className={fontVariables} suppressHydrationWarning>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
