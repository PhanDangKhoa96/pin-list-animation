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
        <main className="flex min-h-dvh flex-col">
            <header className="bg-gradient-to-r from-[#0068ff] to-[#0190f3] text-white">
                <div className="mx-auto flex h-[84px] w-full max-w-[430px] items-end gap-3 px-4 pb-3">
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
                </div>
            </header>

            <div className="relative mx-auto w-full max-w-[430px] flex-1">
                <div className="flex flex-col gap-4 px-4 pt-20 pb-4">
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

                <PinList />
            </div>

            <div className="sticky bottom-0 bg-white text-[15px] text-neutral-400">
                <div className="mx-auto flex h-16 w-full max-w-[430px] items-center px-4">
                    Message
                </div>
            </div>
        </main>
    );
}
