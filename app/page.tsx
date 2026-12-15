import {PinList} from "@/components/blocks/pin-list/PinList";

export default function Home() {
    return (
        <main className="mx-auto flex min-h-dvh w-full max-w-[430px] flex-col justify-center px-1.5 py-4">
            <PinList />
        </main>
    );
}
