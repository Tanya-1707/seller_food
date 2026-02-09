import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import Layout from "../layouts/Layout";
import { CartProvider } from "../context/CartContext";

export const metadata: Metadata = {
  title: "Salar Food Delivery",
  description: "Delicious food delivered to your doorstep",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" type="text/css" href="https://fonts.googleapis.com/css?family=Inter:300,400,500,600,700,900" />
        <link href="/assets/css/nucleo-icons.css" rel="stylesheet" />
        <link href="/assets/css/nucleo-svg.css" rel="stylesheet" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Rounded:opsz,wght,FILL,GRAD@24,400,0,0" />
        <link id="pagestyle" href="/assets/css/material-kit-pro.css?v=3.1.0" rel="stylesheet" />
        <link href="https://cdn.jsdelivr.net/npm/remixicon@4.0.0/fonts/remixicon.css" rel="stylesheet" />
        <link rel="stylesheet" href="https://cdn-uicons.flaticon.com/3.0.0/uicons-regular-rounded/css/uicons-regular-rounded.css" />
        <link rel="stylesheet" href="https://cdn-uicons.flaticon.com/3.0.0/uicons-solid-rounded/css/uicons-solid-rounded.css" />
        <link rel="stylesheet" href="https://cdn-uicons.flaticon.com/3.0.0/uicons-regular-straight/css/uicons-regular-straight.css" />
        <link rel="stylesheet" href="https://cdn-uicons.flaticon.com/3.0.0/uicons-bold-straight/css/uicons-bold-straight.css" />
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.13.1/font/bootstrap-icons.min.css" />
      </head>
      <body className="overflow-x-hidden">
        <CartProvider>
          <Layout>
            {children}
          </Layout>
        </CartProvider>

        {/* Core Scripts */}
        <Script src="https://kit.fontawesome.com/42d5adcbca.js" strategy="afterInteractive" />
        <Script src="/assets/js/core/popper.min.js" strategy="beforeInteractive" />
        <Script src="/assets/js/core/bootstrap.min.js" strategy="beforeInteractive" />

        {/* Plugin Scripts */}
        <Script src="/assets/js/plugins/perfect-scrollbar.min.js" strategy="afterInteractive" />
        <Script src="/assets/js/plugins/typedjs.js" strategy="afterInteractive" />
        <Script src="/assets/js/plugins/countup.min.js" strategy="afterInteractive" />
        <Script src="/assets/js/plugins/rellax.min.js" strategy="lazyOnload" />
        <Script src="/assets/js/plugins/tilt.min.js" strategy="lazyOnload" />
        <Script src="/assets/js/plugins/choices.min.js" strategy="afterInteractive" />
        <Script src="/assets/js/plugins/parallax.min.js" strategy="lazyOnload" />
        <Script src="/assets/js/plugins/nouislider.min.js" strategy="afterInteractive" />
        <Script src="/assets/js/plugins/anime.min.js" strategy="afterInteractive" />
        <Script src="https://maps.googleapis.com/maps/api/js?key=AIzaSyDTTfWur0PDbZWPr7Pmq8K3jiDp0_xUziI" strategy="lazyOnload" />
        <Script src="/assets/js/material-kit-pro.min.js?v=3.1.0" strategy="afterInteractive" />

        {/* Additional Missing Plugins from original index.html */}
        <Script src="/assets/js/plugins/glide.min.js" strategy="lazyOnload" />
        <Script src="/assets/js/plugins/chartjs.min.js" strategy="lazyOnload" />
        <Script src="/assets/js/plugins/round-slider.min.js" strategy="lazyOnload" />
        <Script src="/assets/js/plugins/photoswipe.min.js" strategy="lazyOnload" />
        <Script src="/assets/js/plugins/photoswipe-ui-default.min.js" strategy="lazyOnload" />
        <Script src="/assets/js/plugins/flatpickr.min.js" strategy="lazyOnload" />
        <Script src="/assets/js/plugins/prism.min.js" strategy="lazyOnload" />
        <Script src="/assets/js/plugins/highlight.min.js" strategy="lazyOnload" />
      </body>
    </html>
  );
}
