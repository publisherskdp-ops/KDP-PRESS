import type { Metadata } from 'next';
import './globals.css';
import InteractiveProvider from "@/components/InteractiveProvider";
import { CartProvider } from "@/components/CartContext";
import { PayPalProvider } from "@/components/PayPalProvider";
import CartDrawer from "@/components/CartDrawer";
import ScriptLoader from "@/components/ScriptLoader";
import SavTalkAutoOpen from "@/components/SavTalkAutoOpen";
import { Toaster } from 'sonner';
import Script from 'next/script';

export const metadata: Metadata = {
  title: 'KDP Press | Publish Your Story Globally',
  description: 'The ultimate platform for authors to publish, market, and sell their books. High-quality publishing services and a curated bookstore.',
  keywords: 'book publishing, self-publishing, ebook, bookstore, author services, KDP Press',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="antialiased" suppressHydrationWarning>
        <CartProvider>
          <PayPalProvider>
            <InteractiveProvider>
              {children}
              <CartDrawer />
              <Toaster richColors position="top-right" />
            </InteractiveProvider>
          </PayPalProvider>
        </CartProvider>
        <Script
          strategy="beforeInteractive"
          src="https://code.jquery.com/jquery-3.6.0.min.js"
        />
        <Script strategy="afterInteractive" src="/assets/js/custom.new.js" />
        {/* <ScriptLoader /> */}
        {/* Sav Talk live chat widget */}
        <SavTalkAutoOpen />
        <Script
          id="savtalk-widget"
          strategy="afterInteractive"
          src="https://livechat.savtechglobal.com/widget.js"
          data-widget-key="PwIE5R4oJ-cw0aOTH-rOAnetkiJF1_RCrHyMzs2OMY8"
        />
      </body>
    </html>
  );
}
