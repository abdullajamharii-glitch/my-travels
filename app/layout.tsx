import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "My Travels — Travel Blog & Photography",
    template: "%s | My Travels",
  },
  description:
    "Honest travel stories, photography, and practical guides from around the world. Explore destinations in Asia, Europe, Africa, and beyond.",
  keywords: ["travel blog", "travel photography", "travel guides", "backpacking", "destinations"],
  openGraph: {
    type: "website",
    siteName: "My Travels",
    title: "My Travels — Travel Blog & Photography",
    description:
      "Honest travel stories, photography, and practical guides from around the world.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1533105079780-92b9be482077?w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "My Travels",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "My Travels — Travel Blog & Photography",
    description: "Honest travel stories, photography, and practical guides from around the world.",
  },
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
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&display=swap"
          rel="stylesheet"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('theme');
                  var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                  if (theme === 'dark' || (!theme && prefersDark)) {
                    document.documentElement.classList.add('dark');
                  }
                } catch(e) {}
              })();
            `,
          }}
        />
      </head>
      <body className="min-h-screen bg-[#fdfaf6] dark:bg-gray-900 text-gray-900 dark:text-gray-100 antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
