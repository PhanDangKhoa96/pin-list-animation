import type {Metadata} from "next";
import "./globals.css";
import {cn} from "@/lib/utilities/cn";
import {Header} from "@/components/global/Header";
import {MotionProvider} from "@/components/global/MotionProvider";
import {geist} from "@/lib/fonts";

export const metadata: Metadata = {
    title: "Khoa Phan Playground",
    description: "Khoa Phan's Playground",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className={cn("antialiased", geist.variable, "font-geist")}>
                <MotionProvider>
                    <Header />
                    {children}
                </MotionProvider>
            </body>
        </html>
    );
}
