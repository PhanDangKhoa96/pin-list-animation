import {PinList} from "@/components/blocks/pin-list/PinList";

export default function Home() {
    return (
        // py-14 leaves room for the action row below the centred card, so short
        // windows scroll instead of cutting it off.
        <main className="mx-auto flex min-h-dvh w-full max-w-[430px] flex-col justify-center px-1.5 py-14">
            <PinList />
        </main>
    );
}
