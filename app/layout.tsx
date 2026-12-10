import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: "SIP Calculator | Kuberzo",
    description:
        "Estimate your SIP investment returns and plan your financial future.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body>{children}</body>
        </html>
    );
}