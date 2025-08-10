import Script from "next/script";
import "./styles/globals.css";

export const metadata = {
  title: "Arabian Luxe — Luxury Arabian Perfumes",
  description: "Exclusive oud, amber and rose fragrances inspired by Dubai.",
  alternates: { languages: { "pl": "/pl", "en": "/en", "ar": "/ar", "de": "/de", "es": "/es" } },
};

export default function RootLayout({ children }) {
  return (
    <html lang="pl">
      <head>
        <Script
          id="usercom-widget"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.civchat = { apiKey: "${process.env.NEXT_PUBLIC_USERCOM_API_KEY}" };
              (function(d, t) {
                  var s = d.createElement(t), options = { app_id: "${process.env.NEXT_PUBLIC_USERCOM_APP_ID}" };
                  s.type = "text/javascript"; s.async = true; s.src = "https://widget.user.com/widget.js";
                  var x = d.getElementsByTagName(t)[0]; x.parentNode.insertBefore(s, x);
              })(document, "script");
            `,
          }}
        />
      </head>
      <body className="font-sans">{children}</body>
    </html>
  );
}
