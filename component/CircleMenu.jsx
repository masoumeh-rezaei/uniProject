"use client";
import Link from "next/link";

export default function CircleMenu() {
    const items = [
        { label: "صفحه 1", href: "/page-one" },
        { label: "صفحه 2", href: "/page-two" },
        { label: "صفحه 3", href: "/page-three" },
        { label: "صفحه 4", href: "/page-four" },
        { label: "صفحه 5", href: "/page-five" },
    ];

    const radius = 200;
    const centerRadius = 80;
    const circleRadius = 40;

    return (
        <div className="w-full h-screen flex items-center justify-center relative">
            <div className="group/item relative w-[400px] h-[400px] flex items-center justify-center">

                {/* gig circle */}
                <div className="w-40 h-40 bg-yellow-400 rounded-full flex items-center justify-center
                                text-xl font-bold cursor-pointer transition-all duration-300
                                group-hover/item:scale-110 shadow-xl">
                    مرکز
                </div>

                {items.map((item, i) => {
                    const angle = (360 / items.length) * i;
                    const lineLength = radius - centerRadius;
                    const translateX = centerRadius + lineLength - circleRadius;

                    return (
                        <div
                            key={i}
                            className="absolute top-1/2 left-1/2 opacity-0 scale-50
                                        transition-all duration-500 ease-[cubic-bezier(.17,.67,.42,1.59)]
                                        pointer-events-none
                                        group-hover/item:opacity-100 group-hover/item:scale-100
                                        group-hover/item:pointer-events-auto"
                            style={{
                                transform: `translate(-50%, -50%) rotate(${angle}deg)`,
                                transitionDelay: `${i * 70}ms`
                            }}
                        >
                            {/* line */}
                            <div
                                className="absolute bg-yellow-400 h-[2px] rounded-full origin-left
                                           scale-x-0 transition-all duration-500
                                           group-hover/item:scale-x-100"
                                style={{
                                    width: lineLength + "px",
                                    transform: `translateX(${centerRadius}px)`
                                }}
                            />

                            {/* small circles */}
                            <Link
                                href={item.href}
                                className="absolute w-20 h-20 bg-white border-2 border-yellow-500
                                           rounded-full flex items-center justify-center text-sm font-medium
                                           hover:bg-yellow-100 transition cursor-pointer shadow-md
                                           hover:shadow-xl"
                                style={{
                                    transform: `translateX(${translateX}px) rotate(-${angle}deg)`
                                }}
                            >
                                {item.label}
                            </Link>
                        </div>
                    );
                })}

            </div>
        </div>
    );
}
