type Pin = {
    id: string;
    title: string;
    author: string;
};

const pins: Pin[] = [
    {
        id: "pin-1",
        title: "Pinned message one, a longer line of placeholder text that wraps onto two lines",
        author: "Message from Alex",
    },
    {
        id: "pin-2",
        title: "[File] Placeholder document - Pinned attachment.pdf",
        author: "Message from Sam",
    },
];

export {pins};
export type {Pin};
