"use client";

import {MotionConfig} from "motion/react";
import type {PropsWithChildren} from "react";

const MotionProvider = ({children}: PropsWithChildren) => (
    <MotionConfig reducedMotion="user">{children}</MotionConfig>
);

export {MotionProvider};
