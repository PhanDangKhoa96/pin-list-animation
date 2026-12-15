"use client";

import {AnimatePresence, motion, type Transition} from "motion/react";
import {useEffect, useLayoutEffect, useRef, useState} from "react";
import {cn} from "@/lib/utilities/cn";
import {pins, type Pin} from "./data";

const spring: Transition = {type: "spring", duration: 0.42, bounce: 0.12};
const fade: Transition = {duration: 0.18, ease: [0.23, 1, 0.32, 1]};

const useHeight = (open: boolean) => {
    const ref = useRef<HTMLDivElement>(null);
    const [height, setHeight] = useState<number | "auto">("auto");

    useLayoutEffect(() => {
        const node = ref.current;
        if (!node) return;
        const observer = new ResizeObserver(([entry]) =>
            setHeight(entry.borderBoxSize[0].blockSize)
        );
        observer.observe(node);
        return () => observer.disconnect();
    }, []);

    // The observer reports a frame late; measuring here starts the height
    // spring together with the pin morph, so the pin doesn't wobble.
    useLayoutEffect(() => {
        if (ref.current) setHeight(ref.current.getBoundingClientRect().height);
    }, [open]);

    return [ref, height] as const;
};

const PinIcon = () => (
    <svg
        viewBox="0 0 24 24"
        className="size-5 shrink-0 text-[#0068ff]"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.6}
        aria-hidden>
        <path d="M12 3.5c4.97 0 9 3.36 9 7.5s-4.03 7.5-9 7.5c-.9 0-1.77-.11-2.6-.32L5 20l1.08-3.6C4.18 15.03 3 13.13 3 11c0-4.14 4.03-7.5 9-7.5Z" />
        <path d="M8 10h8M8 13h5" strokeLinecap="round" />
    </svg>
);

const Chevron = ({open}: {open: boolean}) => (
    <motion.svg
        viewBox="0 0 12 12"
        className="size-3"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        animate={{rotate: open ? 180 : 0}}
        transition={spring}
        aria-hidden>
        <path d="m3 4.5 3 3 3-3" strokeLinecap="round" strokeLinejoin="round" />
    </motion.svg>
);

const PinRow = ({
    pin,
    collapsed,
    morph,
}: {
    pin: Pin;
    collapsed?: boolean;
    morph?: boolean;
}) => (
    <motion.div
        layoutId={morph ? "pin-morph" : undefined}
        layout="position"
        transition={spring}
        className="flex min-w-0 flex-1 items-center gap-3">
        <PinIcon />
        <div className="min-w-0 flex-1">
            <p
                className={cn(
                    "text-[14px] leading-[18px] text-neutral-900",
                    collapsed ? "truncate" : "line-clamp-2"
                )}>
                {pin.title}
            </p>
            <p className="mt-0.5 truncate text-[12px] text-neutral-500">
                {pin.author}
            </p>
        </div>
    </motion.div>
);

const SectionHeader = ({title, action}: {title: string; action: string}) => (
    <div className="flex items-center justify-between px-3 pt-3 pb-2 text-[12.5px]">
        <span className="font-semibold text-neutral-900">{title}</span>
        <span className="text-neutral-500">{action}</span>
    </div>
);

const PinList = () => {
    const [open, setOpen] = useState(false);
    const [contentRef, height] = useHeight(open);
    const [first, ...rest] = pins;

    useEffect(() => {
        if (!open) return;
        const onKey = (e: KeyboardEvent) =>
            e.key === "Escape" && setOpen(false);
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [open]);

    return (
        <>
            <AnimatePresence>
                {open && (
                    <motion.button
                        key="backdrop"
                        aria-label="Close pin list"
                        className="fixed inset-0 z-30 cursor-default bg-black/55"
                        initial={{opacity: 0}}
                        animate={{opacity: 1}}
                        exit={{opacity: 0}}
                        transition={fade}
                        onClick={() => setOpen(false)}
                    />
                )}
            </AnimatePresence>

            <div className="relative z-40">
                <motion.div
                    className="relative overflow-hidden rounded-[10px] bg-white shadow-[0_2px_10px_rgb(0_0_0/0.08)]"
                    initial={false}
                    animate={{height}}
                    transition={spring}>
                    <div ref={contentRef}>
                        <AnimatePresence mode="popLayout" initial={false}>
                            {open ? (
                                <motion.div
                                    key="expanded"
                                    initial={{opacity: 0, y: -28}}
                                    animate={{opacity: 1, y: 0}}
                                    exit={{opacity: 0, y: -12}}
                                    transition={spring}>
                                    <SectionHeader
                                        title="Upcoming reminders"
                                        action="View calendar"
                                    />
                                    <p className="pb-4 text-center text-[12.5px] text-neutral-500">
                                        No upcoming reminder yet
                                    </p>
                                    <div className="h-2 bg-[#e9edf2]" />
                                    <SectionHeader
                                        title="Pin list"
                                        action="View board"
                                    />
                                    <ul>
                                        {[first, ...rest].map((pin, i) => (
                                            <motion.li
                                                key={pin.id}
                                                className="flex border-b border-neutral-100 px-3 py-2.5 last:border-none"
                                                initial={
                                                    i === 0
                                                        ? false
                                                        : {opacity: 0, y: -8}
                                                }
                                                animate={{opacity: 1, y: 0}}
                                                transition={{
                                                    ...spring,
                                                    delay: i * 0.03,
                                                }}>
                                                <PinRow
                                                    pin={pin}
                                                    morph={i === 0}
                                                />
                                            </motion.li>
                                        ))}
                                    </ul>
                                </motion.div>
                            ) : (
                                <motion.button
                                    key="collapsed"
                                    type="button"
                                    onClick={() => setOpen(true)}
                                    aria-expanded={false}
                                    aria-label="Expand pin list"
                                    className="flex w-full items-center gap-3 px-3 py-2.5 text-left"
                                    initial={{opacity: 0}}
                                    animate={{opacity: 1}}
                                    exit={{opacity: 0}}
                                    transition={fade}>
                                    <PinRow pin={first} collapsed morph />
                                    {rest.length > 0 && (
                                        <span className="flex shrink-0 items-center gap-1 rounded-full border border-neutral-300 px-2.5 py-0.5 text-[12.5px] text-neutral-700">
                                            +{rest.length}
                                            <Chevron open={false} />
                                        </span>
                                    )}
                                </motion.button>
                            )}
                        </AnimatePresence>
                    </div>
                </motion.div>

                <AnimatePresence>
                    {open && (
                        <motion.div
                            key="footer"
                            className="absolute inset-x-0 top-full flex items-center justify-between px-3 pt-3 text-[13px] text-white"
                            initial={{opacity: 0, y: -10}}
                            animate={{
                                opacity: 1,
                                y: 0,
                                transition: {...spring, delay: 0.06},
                            }}
                            exit={{opacity: 0, transition: {duration: 0.1}}}>
                            <button
                                type="button"
                                className="flex items-center gap-1.5">
                                <svg
                                    viewBox="0 0 16 16"
                                    className="size-3.5"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth={1.4}
                                    aria-hidden>
                                    <path
                                        d="M10.5 2.5 13.5 5.5 5.5 13.5H2.5v-3l8-8Z"
                                        strokeLinejoin="round"
                                    />
                                </svg>
                                Edit
                            </button>
                            <button
                                type="button"
                                onClick={() => setOpen(false)}
                                aria-expanded
                                className="flex items-center gap-1.5">
                                Collapse
                                <Chevron open />
                            </button>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </>
    );
};

export {PinList};
