import {PinList} from "@/components/blocks/pin-list/PinList";

const bubbles = [
    {side: "left", w: "w-40"},
    {side: "left", w: "w-24"},
    {side: "left", w: "w-48"},
    {side: "right", w: "w-36"},
    {side: "left", w: "w-28"},
    {side: "right", w: "w-52"},
    {side: "left", w: "w-44"},
] as const;

export default function Home() {
    return (
        <main className="grid min-h-dvh place-items-center bg-neutral-950 p-4">
            <div className="relative h-[min(844px,calc(100dvh-2rem))] w-[min(390px,calc(100vw-2rem))] overflow-hidden rounded-[44px] bg-[#e2e9f1] shadow-2xl ring-8 ring-neutral-800">
                <header className="flex h-[84px] items-end gap-3 bg-gradient-to-r from-[#0068ff] to-[#0190f3] px-4 pb-3 text-white">
                    <svg
                        viewBox="0 0 24 24"
                        className="mb-1 size-5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2}
                        aria-hidden>
                        <path
                            d="m15 5-7 7 7 7"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
                    <div className="leading-tight">
                        <p className="text-[17px] font-medium">Group chat</p>
                        <p className="text-[11px] opacity-70">5 members</p>
                    </div>
                </header>

                <div className="flex flex-col gap-4 px-4 pt-20">
                    {bubbles.map((b, i) => (
                        <div
                            key={i}
                            className={`h-12 rounded-xl ${b.w} ${
                                b.side === "right"
                                    ? "self-end bg-[#d4e6ff]"
                                    : "bg-white"
                            }`}
                        />
                    ))}
                </div>

                <div className="absolute inset-x-0 bottom-0 flex h-16 items-center bg-white px-4 text-[15px] text-neutral-400">
                    Message
                </div>

                <PinList />
            </div>
        </main>
    );
}
