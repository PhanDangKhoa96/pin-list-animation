"use client";

import {AnimatePresence, motion, type Transition} from "motion/react";
import {
    type ReactNode,
    useEffect,
    useLayoutEffect,
    useRef,
    useState,
} from "react";
import {cn} from "@/lib/utilities/cn";
import {pins, type Pin} from "./data";

const spring: Transition = {type: "spring", duration: 0.63, bounce: 0.12};
const fade: Transition = {duration: 0.28, ease: [0.23, 1, 0.32, 1]};

const card = "rounded-[10px] bg-white shadow-[0_2px_10px_rgb(0_0_0/0.08)]";

// The first pin's closing ellipsis and +1 pill swap places with the end of its
// title: one side leaves before the other arrives, so they never overlap.
const swap = (entering: boolean): Transition =>
    entering ? {...fade, delay: 0.13} : {...fade, duration: 0.13};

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

const chevron = {down: "M3 4.5L6 7.5L9 4.5", up: "M3 7.5L6 4.5L9 7.5"};

// Flips through flat instead of rotating, which looks broken at this size.
const Chevron = ({open}: {open: boolean}) => (
    <svg
        viewBox="0 0 12 12"
        className="size-3"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        aria-hidden>
        <motion.path
            initial={{d: chevron.down}}
            animate={{d: open ? chevron.up : chevron.down}}
            transition={spring}
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
);

const pinText = {
    title: "text-[14px] leading-[18px] text-neutral-900",
    author: "mt-0.5 truncate text-[12px] text-neutral-500",
};

const PinRow = ({pin}: {pin: Pin}) => (
    <div className="flex items-center gap-3 px-3 py-2.5">
        <PinIcon />
        <div className="min-w-0 flex-1">
            <p className={cn("line-clamp-2", pinText.title)}>{pin.title}</p>
            <p className={pinText.author}>{pin.author}</p>
        </div>
    </div>
);

const PILL_GAP = 12;

// Where the first line has to stop, in px, to leave room for "…" and the pill.
// Null when the whole title fits.
const measureCut = (title: HTMLElement, ellipsis: number, pill: number) => {
    const text = title.firstChild;
    if (!text?.textContent) return null;
    const {left, width} = title.getBoundingClientRect();
    const limit = width - (pill ? pill + PILL_GAP : 0);
    const range = document.createRange();
    let firstTop: number | undefined;
    let cut = 0;
    for (let i = 0; i < text.textContent.length; i++) {
        range.setStart(text, i);
        range.setEnd(text, i + 1);
        const rect = range.getBoundingClientRect();
        firstTop ??= rect.top;
        const right = rect.right - left;
        if (rect.top > firstTop + 1 || right > limit) return cut;
        const isSpace = text.textContent[i].trim() === "";
        if (!isSpace && right + ellipsis <= limit) cut = right;
    }
    return null;
};

// One element in both states: the title is always laid out at its open width,
// and closing only hides its second line and the end of its first.
const FirstPin = ({
    pin,
    more,
    open,
    onOpen,
}: {
    pin: Pin;
    more: number;
    open: boolean;
    onOpen: () => void;
}) => {
    const titleRef = useRef<HTMLParagraphElement>(null);
    const ellipsisRef = useRef<HTMLSpanElement>(null);
    const pillRef = useRef<HTMLSpanElement>(null);
    const [cut, setCut] = useState<number | null>();

    useLayoutEffect(() => {
        const title = titleRef.current;
        if (!title) return;
        const measure = () =>
            setCut(
                measureCut(
                    title,
                    ellipsisRef.current?.getBoundingClientRect().width ?? 0,
                    pillRef.current?.getBoundingClientRect().width ?? 0
                )
            );
        measure();
        const observer = new ResizeObserver(measure);
        observer.observe(title);
        document.fonts.ready.then(measure);
        return () => observer.disconnect();
    }, [pin.title, more]);

    // Until measured (server HTML), stop the title roughly where the pill is.
    const stop = cut === undefined ? "calc(100% - 62px)" : `${cut}px`;
    const mask =
        cut === null
            ? undefined
            : `linear-gradient(to right, #000 ${stop}, rgb(0 0 0 / var(--tail)) ${stop})`;

    return (
        <div className="relative flex items-center gap-3 px-3 py-2.5">
            <PinIcon />
            <div className="min-w-0 flex-1">
                <motion.div
                    className="relative overflow-hidden"
                    initial={false}
                    animate={{height: open ? "auto" : 18}}
                    transition={spring}>
                    <motion.p
                        ref={titleRef}
                        className={cn("line-clamp-2", pinText.title)}
                        style={{maskImage: mask}}
                        initial={false}
                        animate={{"--tail": open ? 1 : 0}}
                        transition={swap(open)}>
                        {pin.title}
                    </motion.p>
                    <motion.span
                        ref={ellipsisRef}
                        className={cn("absolute top-0", pinText.title)}
                        style={{
                            left: cut ?? 0,
                            visibility: cut == null ? "hidden" : undefined,
                        }}
                        initial={false}
                        animate={{opacity: open ? 0 : 1}}
                        transition={swap(!open)}
                        aria-hidden>
                        …
                    </motion.span>
                </motion.div>
                <p className={pinText.author}>{pin.author}</p>
            </div>
            {more > 0 && (
                <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center">
                    <motion.span
                        ref={pillRef}
                        className="flex items-center gap-1 rounded-full border border-neutral-300 px-2.5 py-0.5 text-[12.5px] text-neutral-700"
                        initial={false}
                        animate={{opacity: open ? 0 : 1}}
                        transition={swap(!open)}
                        aria-hidden={open}>
                        +{more}
                        <Chevron open={false} />
                    </motion.span>
                </div>
            )}
            {!open && (
                <button
                    type="button"
                    onClick={onOpen}
                    aria-expanded={false}
                    aria-label="Expand pin list"
                    className="absolute inset-0 rounded-[10px]"
                />
            )}
        </div>
    );
};

const TitleRow = ({title, action}: {title: ReactNode; action: ReactNode}) => (
    <div className="flex items-center justify-between px-3 py-2.5 text-[12.5px]">
        <span className="font-semibold text-neutral-900">{title}</span>
        <span className="text-neutral-500">{action}</span>
    </div>
);

const DIVIDER = "border-b border-neutral-100";

// The pin list card covers the reminders text at both ends of the motion. Fading
// in lasts as long as the card's spring, so it still shows once uncovered;
// fading out is done by the time the text is covered again.
const textFade = {
    in: {duration: 0.63, ease: "easeOut"},
    out: {duration: 0.15, ease: "easeOut"},
} satisfies Record<string, Transition>;

// Moves into place while the reminders card scales up. This and the title row
// below follow that card's "tucked" and "rest" states, and stay put without it.
const Settle = ({
    x = 0,
    y = 0,
    fades = false,
    children,
}: {
    x?: number;
    y?: number;
    fades?: boolean;
    children: string;
}) => (
    <motion.span
        className="block"
        variants={{
            tucked: {
                x,
                y,
                ...(fades && {opacity: 0}),
                transition: {...spring, opacity: textFade.out},
            },
            rest: {
                x: 0,
                y: 0,
                ...(fades && {opacity: 1}),
                transition: {...spring, opacity: textFade.in},
            },
        }}>
        {children}
    </motion.span>
);

// The title row opens from no height to its own. A grid track needs no measuring,
// which the card's scale would throw off, and never grows past its content.
const Reminders = () => (
    <>
        <motion.div
            className={cn("grid", DIVIDER)}
            variants={{
                tucked: {gridTemplateRows: "0fr"},
                rest: {gridTemplateRows: "1fr"},
            }}
            transition={spring}>
            <div className="overflow-hidden">
                <TitleRow
                    title={<Settle x={2}>Upcoming reminders</Settle>}
                    action={<Settle x={-2}>View calendar</Settle>}
                />
            </div>
        </motion.div>
        <div className="py-3 text-center text-[12.5px] text-neutral-500">
            <Settle y={-2} fades>
                No upcoming reminder yet
            </Settle>
        </div>
    </>
);

const PinListHeader = () => (
    <div className={cn("shrink-0", DIVIDER)}>
        <TitleRow title="Pin list" action="View board" />
    </div>
);

const shadow = (alpha: number) => `0 2px 10px rgb(0 0 0 / ${alpha})`;
const remindersCard = {
    // Without its shadow, which would show around the closed bar.
    tucked: {scale: 0.9, boxShadow: shadow(0)},
    rest: {scale: 1, boxShadow: shadow(0.08)},
};

// Keeps the reminders card out of sight below the pin list card's top edge.
// Closed, the clip also starts 1px in, so no sliver shows when the top edge falls
// between pixels.
const clip = (top: number) => `inset(${top}px -20px -20px -20px)`;

// The card scales in place from its top edge, while the outer element grows to
// push the pin list card down off it. The invisible copy gives the outer element
// its full height, whatever the opening title row is doing.
const RemindersCard = () => (
    <motion.div
        className="relative"
        initial={{height: 0, clipPath: clip(1)}}
        animate={{height: "auto", clipPath: clip(-20)}}
        exit={{height: 0, clipPath: clip(1)}}
        transition={spring}>
        <div className="invisible pb-2" aria-hidden>
            <Reminders />
        </div>
        <motion.div
            className="pointer-events-auto absolute inset-x-0 top-0 origin-top overflow-hidden rounded-[10px] bg-white"
            variants={remindersCard}
            initial="tucked"
            animate="rest"
            exit="tucked"
            transition={spring}>
            <Reminders />
        </motion.div>
    </motion.div>
);

const FOOTER =
    "flex items-center justify-between px-3 pt-3 text-[13px] text-white";

// Invisible copy of the open layout. It is what the page centres, so the top
// edge is the same whether the list is open or closed.
const OpenSize = () => (
    <div className="invisible col-start-1 row-start-1" aria-hidden>
        <div className="pb-2">
            <Reminders />
        </div>
        <PinListHeader />
        {pins.map((pin, i) => (
            <div key={pin.id} className={cn(i > 0 && "border-t")}>
                <PinRow pin={pin} />
            </div>
        ))}
        <div className={FOOTER}>Edit</div>
    </div>
);

const PinList = () => {
    const [open, setOpen] = useState(false);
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

            <div className="grid">
                <OpenSize />
                <div className="pointer-events-none relative z-40 col-start-1 row-start-1 self-start">
                    <AnimatePresence>
                        {open && <RemindersCard key="reminders" />}
                    </AnimatePresence>

                    <div
                        className={cn(
                            "pointer-events-auto relative overflow-hidden",
                            card
                        )}
                        role="list">
                        <AnimatePresence initial={false}>
                            {open && (
                                <motion.div
                                    key="header"
                                    role="presentation"
                                    className="flex flex-col justify-end overflow-hidden"
                                    initial={{height: 0}}
                                    animate={{height: "auto"}}
                                    exit={{height: 0}}
                                    transition={spring}>
                                    <PinListHeader />
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <div role="listitem">
                            <FirstPin
                                pin={first}
                                more={rest.length}
                                open={open}
                                onOpen={() => setOpen(true)}
                            />
                        </div>

                        <AnimatePresence initial={false}>
                            {open && (
                                <motion.div
                                    key="rest"
                                    role="presentation"
                                    className="overflow-hidden"
                                    initial={{height: 0}}
                                    animate={{height: "auto"}}
                                    exit={{height: 0}}
                                    transition={spring}>
                                    {rest.map((pin) => (
                                        <div
                                            key={pin.id}
                                            role="listitem"
                                            className="border-t border-neutral-100">
                                            <PinRow pin={pin} />
                                        </div>
                                    ))}
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    <AnimatePresence>
                        {open && (
                            <motion.div
                                key="footer"
                                className={cn(
                                    "pointer-events-auto absolute inset-x-0 top-full",
                                    FOOTER
                                )}
                                initial={{opacity: 0, y: -10}}
                                animate={{
                                    opacity: 1,
                                    y: 0,
                                    transition: {...spring, delay: 0.09},
                                }}
                                exit={{
                                    opacity: 0,
                                    transition: {duration: 0.15},
                                }}>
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
            </div>
        </>
    );
};

export {PinList};
