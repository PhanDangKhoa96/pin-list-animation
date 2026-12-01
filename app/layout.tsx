import type {Metadata} from "next";
import "./globals.css";
import {cn} from "@/lib/utilities/cn";
import {Header} from "@/components/global/Header";
import {MotionProvider} from "@/components/global/MotionProvider";
import {geist} from "@/lib/fonts";

export const metadata: Metadata = {
    title: "KP Playground - Pin List",
    description:
        "A personal experiment by Khoa Phan exploring an expanding pin list animation, where a collapsed pinned-message bar morphs into a full panel, built with Next.js and Tailwind CSS.",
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
