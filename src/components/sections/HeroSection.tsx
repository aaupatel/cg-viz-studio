"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Box,
  ShoppingCart,
  Tag,
  Search,
  Users,
  Download,
  Heart,
  Star,
  Upload,
  LayoutGrid,
  Headphones,
} from "lucide-react";

// --- Headlines Array ---
const headlines = [
  "Discover, Buy, and Sell\nDigital Products",
  "Sell for Free,\nPay Only When You Earn",
  "Instant Payouts,\nFull Control, No Limits",
  "Buy Once, Download\nAnytime, Keep Forever",
];

// --- Typewriter Effect Component ---
const Typewriter = () => {
  const [headlineIndex, setHeadlineIndex] = useState(0);
  const [typedText, setTypedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentHeadline = headlines[headlineIndex];
    const typingSpeed = isDeleting ? 50 : 100;

    const handleTyping = () => {
      if (isDeleting) {
        setTypedText((current) => current.substring(0, current.length - 1));
      } else {
        setTypedText((current) =>
          currentHeadline.substring(0, current.length + 1)
        );
      }

      if (!isDeleting && typedText === currentHeadline) {
        setTimeout(() => setIsDeleting(true), 3000);
      } else if (isDeleting && typedText === "") {
        setIsDeleting(false);
        setHeadlineIndex((prev) => (prev + 1) % headlines.length);
      }
    };

    const timeout = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timeout);
  }, [typedText, isDeleting, headlineIndex]);

  return (
    <h1 className="text-xl sm:text-3xl md:text-[3em] font-semibold leading-[1.1] tracking-tight text-foreground min-h-[60px] sm:min-h-[120px] md:min-h-[150px] whitespace-pre-wrap">
      {typedText}
      <span className="opacity-100 animate-pulse">|</span>
    </h1>
  );
};

// --- Floating Bubbles Component ---
const FloatingBubbles = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const bubbles = [
    {
      icon: <Box className="text-[#4F46E5]" />,
      pos: { x: -1377.5, y: -463.5 },
      size: "w-10 h-10",
      title: "3D Models",
      description:
        "Browse thousands of high-quality 3D models for your projects. Filter by category, style, format, and more.",
      src: "https://www.3dimli.com/_next/static/media/car-model.40128753.avif",
    },
    {
      icon: <Users className="text-purple-600" />,
      pos: { x: -1420, y: -200 },
      size: "w-10 h-10",
      title: "Community",
      description: "Join thousands of 3D artists and designers.",
    },
    {
      icon: <Heart className="text-red-500" />,
      pos: { x: -1400, y: 20 },
      size: "w-10 h-10",
      title: "Favorites",
      description: "Save models you love for quick access later.",
    },
    {
      icon: <Tag className="text-amber-600" />,
      pos: { x: -1210, y: -350 },
      size: "w-10 h-10",
      title: "Pricing",
      description: "Flexible pricing options for creators and businesses.",
    },
    {
      icon: <Download className="text-cyan-600" />,
      pos: { x: -1210, y: -100 },
      size: "w-10 h-10",
      title: "Downloads",
      description: "Access your purchased models anywhere, anytime.",
    },
    {
      icon: <Star className="text-yellow-500" />,
      pos: { x: -1100, y: 50 },
      size: "w-10 h-10",
      title: "Featured Models",
      description:
        "Discover our handpicked selection of premium 3D models and assets from top creators.",
    },

    {
      icon: <ShoppingCart className="text-emerald-600" />,
      pos: { x: -220, y: -450 },
      size: "w-10 h-10",
      title: "Checkout",
      description: "Fast and secure payments for your 3D models purchases.",
    },
    {
      icon: <Search className="text-blue-600" />,
      pos: { x: -200, y: -250 },
      size: "w-10 h-10",
      title: "Search",
      description: "Find exactly what you need with our powerful search tools.",
    },
    {
      icon: <Upload className="text-emerald-600" />,
      pos: { x: -200, y: -50 },
      size: "w-10 h-10",
      title: "Upload Models",
      description:
        "Share your creations with our community. Upload your 3D models and reach thousands of potential buyers.",
      src: "https://www.3dimli.com/_next/static/media/car-model.40128753.avif",
    },
    {
      icon: <LayoutGrid className="text-orange-500" />,
      pos: { x: -350, y: -20 },
      size: "w-10 h-10",
      title: "Categories",
      description: "Explore our organised collection by categories.",
    },
    {
      icon: <Headphones className="text-gray-500" />,
      pos: { x: -850, y: 90 },
      size: "w-10 h-10",
      title: "Support",
      description: "Get help when you need it from our friendly support team",
    },
  ];

  return (
    <div className="absolute top-1/2 left-1/2 w-full h-full">
      {bubbles.map((bubble, i) => (
        <motion.div
          key={i}
          className="absolute top-1/2 left-1/2"
          initial={{ x: bubble.pos.x, y: bubble.pos.y, opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: i * 0.1, duration: 0.5 }}
          onMouseEnter={() => setHoveredIndex(i)}
          onMouseLeave={() => setHoveredIndex(null)}
        >
          <motion.div
            animate={{ y: [0, -10, 0], rotate: [0, 5, 0] }}
            transition={{
              duration: 5 + i,
              repeat: Infinity,
              repeatType: "mirror",
            }}
            className={`relative rounded-full backdrop-blur-lg bg-white/70 dark:bg-white/10 shadow-lg p-3.5 flex items-center justify-center border border-white/40 dark:border-white/10 cursor-grab`}
          >
            <div className={`${bubble.size} flex items-center justify-center`}>
              {bubble.icon}
            </div>
          </motion.div>
          <AnimatePresence>
            {hoveredIndex === i && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 10 }}
                transition={{ duration: 0.2 }}
                className="absolute bottom-auto top-full left-1/2 transform -translate-x-1/2 mt-2 w-48 pointer-events-none z-50"
              >
                <div className="rounded-lg text-foreground dark:border-neutral-600 text-card-foreground shadow-xl bg-white/95 border-indigo-400 border border-dashed">
                  <div className="flex flex-col space-y-1.5 p-4 pb-1">
                    <h3 className="tracking-tight text-xs font-medium flex items-center gap-2">
                      <span className="p-1 bg-indigo-50 dark:bg-indigo-900/20 rounded-full flex items-center justify-center w-8 h-8">
                        {bubble.icon}
                      </span>
                      {bubble.title}
                    </h3>
                  </div>
                  <div className="p-4 pt-1">
                    <p className="text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
                      {bubble.description}
                    </p>
                    {bubble.src && (
                      <img
                        src={bubble.src}
                        alt={bubble.title}
                        width={150}
                        height={84}
                        className="mt-2 rounded-md w-full h-auto"
                      />
                    )}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      ))}
    </div>
  );
};

export default function HeroSection() {
  return (
    <section className="relative w-full h-screen overflow-hidden z-10">
      {/* Animated Background Gradient */}
      <div className="container absolute inset-x-0 md:top-10 min-h-0 pl-20 py-24 flex overflow-hidden z-0">
        <motion.span
          animate={{ x: [0, 50, 0], y: [0, -50, 0], rotate: [0, 10, 0] }}
          transition={{ duration: 20, repeat: Infinity, repeatType: "mirror" }}
          className="bg-[#ef233c] block blur-3xl filter h-72 lg:h-96 lg:w-96 mix-blend-multiply opacity-10 rounded-full w-72"
        />
        <motion.span
          animate={{ x: [0, -50, 0], y: [0, 50, 0], rotate: [0, -10, 0] }}
          transition={{
            duration: 25,
            repeat: Infinity,
            repeatType: "mirror",
            delay: 5,
          }}
          className="-ml-20 bg-[#04868b] block blur-3xl filter h-72 lg:h-96 lg:w-96 mix-blend-multiply mt-40 opacity-10 rounded-full w-72"
        />
      </div>

      {/* Main Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <div className="w-full absolute ">
          <Typewriter />
          <p className="text-sm sm:text-lg px-5 md:px-0 font-medium leading-[1.4] text-gray-400 max-w-3xl mx-auto mb-8 md:mb-16">
            Your one-stop digital platform for 3D models and digital creations.
            <br className="hidden md:block" />
            Join our community of creators and collectors today.
          </p>
          <div className="frutiger-inner flex justify-center relative">
            <a
              href="/search?page=1"
              className="frutiger-button h-auto absolute inline-flex items-center justify-center rounded-full transition-colors text-xs z-50 sm:text-base font-medium py-3 sm:py-3.5 px-6 bg-sky-600 hover:bg-sky-700 text-neutral-50 dark:bg-transparent dark:border whitespace-nowrap dark:border-neutral-700 dark:text-neutral-300 dark:hover:bg-neutral-800 w-40 sm:w-60 overflow-hidden"
            >
              Explore all products
            </a>
            <FloatingBubbles />
          </div>
        </div>
      </div>
    </section>
  );
}
