import React from "react";
import type { Metadata } from "next";
import "./globals.css";
import '@fontsource/inter/400.css';
import '@fontsource/inter/700.css';
import '@fontsource/nunito-sans/400.css';
import '@fontsource/nunito-sans/700.css';
import '@fontsource/jetbrains-mono/400.css';
import Sidebar from '@/components/layout/Sidebar';
import TopNav from '@/components/layout/TopNav';
import BottomPlayerBar from '@/components/player/BottomPlayerBar';
import ErrorBoundary from '@/components/ui/ErrorBoundary';
import CustomApolloProvider from "./ApolloProvider";

export const metadata: Metadata = {
  title: "Barbu Music Studio",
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
        <link href="https://fonts.googleapis.com/icon?family=Material+Icons" rel="stylesheet" />
      </head>
      <body className="min-h-screen font-body bg-darkBg text-warmGray">
        <CustomApolloProvider>
          <div className="flex h-screen">
            <Sidebar />
            <div className="flex-1 flex flex-col">
              <TopNav />
              <ErrorBoundary>
                <main className="flex-1 overflow-y-auto">{children}</main>
              </ErrorBoundary>
              <BottomPlayerBar />
            </div>
          </div>
        </CustomApolloProvider>
      </body>
    </html>
  );
}
