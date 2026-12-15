import type {Metadata, Viewport} from "next";
import "./globals.css";
import {cn} from "@/lib/utilities/cn";
import {MotionProvider} from "@/components/global/MotionProvider";
import {geist} from "@/lib/fonts";

export const metadata: Metadata = {
    title: "KP Playground - Pin List",
    description:
        "A personal experiment by Khoa Phan exploring an expanding pin list animation, where a collapsed pinned-message bar morphs into a full panel, built with Next.js and Tailwind CSS.",
};

export const viewport: Viewport = {
    colorScheme: "only light",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body
                className={cn(
                    "bg-[#e2e9f1] antialiased",
                    geist.variable,
                    "font-geist"
                )}>
                <MotionProvider>
                    {children}
                </MotionProvider>
            </body>
        </html>
    );
}
