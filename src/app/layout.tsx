import React from "react";
import type { Metadata } from "next";
import "@/styles/globals.css";
import '@fontsource/inter/400.css';
import '@fontsource/inter/700.css';
import '@fontsource/nunito-sans/400.css';
import '@fontsource/nunito-sans/700.css';
import '@fontsource/jetbrains-mono/400.css';
import Sidebar from '@/components/layout/Sidebar';
import TopNav from '@/components/layout/TopNav';
import BottomPlayerBar from '@/components/player/BottomPlayerBar';
import ErrorBoundary from '@/components/ui/ErrorBoundary';
import CustomApolloProvider from "@/providers/ApolloProvider";
import PlaylistProvider from "@/providers/PlaylistProvider";

export const metadata: Metadata = {
  title: "Echo404 Studios",
  description: "AI-powered music creation and discovery.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="font-body bg-darkBg text-warmGray">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/icon.png" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#0F0F23" />
      </head>
      <body className="min-h-screen flex">
        <ErrorBoundary>
          <CustomApolloProvider>
            <PlaylistProvider>
              <div className="flex flex-1">
                <Sidebar />
                <div className="flex-1 flex flex-col border-l border-mutedPurple">
                  <TopNav />
                  <main className="flex-1 overflow-auto">
                    {children}
                  </main>
                  <BottomPlayerBar />
                </div>
              </div>
            </PlaylistProvider>
          </CustomApolloProvider>
        </ErrorBoundary>
      </body>
    </html>
  );
}
