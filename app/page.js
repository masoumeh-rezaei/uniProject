"use client";

import dynamic from "next/dynamic";

const CircleMenu = dynamic(() => import("@/component/CircleMenu"), {
    ssr: false,
});

export default function Home() {
    return (
        <main>
            <CircleMenu />
        </main>
    );
}
