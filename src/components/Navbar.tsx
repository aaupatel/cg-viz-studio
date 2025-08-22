"use client";

import React, { useState, ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Upload,
  User,
  BookOpen,
  Link as LinkIcon,
  Video,
  Box,
  UserPlus,
  HelpCircle,
  Fingerprint,
  Lightbulb,
  Volume2Icon,
  Tv2,
  Grid2X2,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useTheme } from "@/hooks/useTheme";

// Data for the Discover dropdown menu
const discoverMenuItems = [
  {
    name: "3D Models",
    href: "/search?productType=ThreeDModel",
    icon: <Box className="h-4 w-4" />,
  },
  {
    name: "EBooks",
    href: "/search?productType=Ebook",
    icon: <BookOpen className="h-4 w-4" />,
  },
  {
    name: "Audio",
    href: "/search?productType=Audio",
    icon: <Volume2Icon className="h-4 w-4" />,
  },
  {
    name: "Link",
    href: "/search?productType=Link",
    icon: <LinkIcon className="h-4 w-4" />,
  },
  {
    name: "Digital Products",
    href: "#",
    icon: <Tv2 className="h-4 w-4" />,
    disabled: true,
  },
  {
    name: "Video",
    href: "#",
    icon: <Video className="h-4 w-4" />,
    disabled: true,
  },
  {
    name: "Texture Packs",
    href: "#",
    icon: <Grid2X2 className="h-4 w-4" />,
    disabled: true,
  },
];

export default function Navbar() {
  const [isDiscoverOpen, setIsDiscoverOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Features", href: "/features" },
    { name: "Pricing", href: "/pricing" },
  ];

  return (
    <>
      {/* Desktop Navbar */}
      <header
        className={`sticky top-0 z-20 w-full font-popins transition-transform duration-300 ease-in-out hidden lg:block ${
          theme === "dark" ? "bg-[#171717]" : "bg-white"
        }`}
      >
        <div className="relative z-10 border-foreground transition-colors duration-300 ease-in-out">
          <div className="px-2 lg:px-14 w-full">
            <div className="flex h-16 justify-between items-center sm:h-20">
              {/* Left Section: Logo and Nav Links */}
              <div className="flex items-center gap-x-3 sm:gap-x-8 flex-shrink-0">
                <Link
                  href="/"
                  className="inline-block flex-shrink-0 text-primary-600 cursor-pointer mt-[5px]"
                >
                  <div className="flex items-center">
                    <Image
                      src="https://media.cgvizstudio.com/cg-viz-media/images/3DIMLI%20Images/Logo/3DIMLI%20LOGO.svg"
                      alt="3DIMLI Logo"
                      width={100}
                      height={36}
                      className="h-9 w-auto"
                    />
                    <div className="ml-2 flex flex-col justify-center text-[10px] leading-none border-l border-neutral-700 text-gray-400 border-border pl-2 h-full">
                      <span>BETA</span>
                      <span>1.0.1</span>
                    </div>
                  </div>
                </Link>
                <div className="hidden h-8 border-s border-neutral-700 border-border md:block"></div>
                <nav className="hidden sm:block">
                  <ul className="nc-Navigation items-center hidden lg:flex">
                    <li className="relative focus:outline-none focus:ring-0">
                      <Link
                        href="/"
                        className="text-opacity-80 group relative inline-flex h-10 items-center px-3 py-1.5 text-sm font-medium text-foreground hover:text-opacity-100 focus:outline-none focus-visible:ring-0 sm:h-12"
                      >
                        <span>Home</span>
                      </Link>
                    </li>
                    {/* Discover Dropdown */}
                    <li
                      className="relative focus:outline-none focus:ring-0"
                      onMouseEnter={() => setIsDiscoverOpen(true)}
                      onMouseLeave={() => setIsDiscoverOpen(false)}
                    >
                      <button className="text-opacity-80 group relative inline-flex h-10 items-center px-3 py-1.5 text-sm font-medium text-foreground hover:text-opacity-100 focus:outline-none focus-visible:ring-0 sm:h-12">
                        Discover
                      </button>
                      <AnimatePresence>
                        {isDiscoverOpen && (
                          <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 10 }}
                            transition={{ duration: 0.2 }}
                            className={`absolute z-10 mt-3.5 -ml-14 w-screen max-w-[260px] px-4 sm:px-0 sm:start-0 rounded-2xl ${
                              theme === "dark" ? "bg-[#262626]" : "bg-white"
                            }`}
                          >
                            <div className="overflow-hidden rounded-3xl shadow-lg ring-opacity-5">
                              <div className="relative grid grid-cols-1 gap-6 bg-foreground text-foreground px-6 py-6 rounded-md">
                                <h1 className="text-foreground text-lg font-bold">
                                  Product Types
                                </h1>
                                {discoverMenuItems.map((item) =>
                                  item.disabled ? (
                                    <button
                                      key={item.name}
                                      disabled
                                      className="-m-3 flex items-center rounded-2xl p-2 transition duration-150 ease-in-out cursor-not-allowed text-gray-400 dark:text-neutral-500"
                                      title="Coming Soon"
                                    >
                                      <div className="flex flex-shrink-0 items-center justify-center text-foreground">
                                        {item.icon}
                                      </div>
                                      <div className="ms-4">
                                        <span className="text-sm font-medium">
                                          {item.name}
                                        </span>
                                      </div>
                                    </button>
                                  ) : (
                                    <Link
                                      key={item.name}
                                      href={item.href}
                                      className="-m-3 flex items-center rounded-2xl p-2 transition duration-150 ease-in-out hover:bg-foreground dark:hover:bg-neutral-400/20"
                                    >
                                      <div className="flex flex-shrink-0 items-center justify-center text-foreground">
                                        {item.icon}
                                      </div>
                                      <div className="ms-4">
                                        <span className="text-sm font-medium">
                                          {item.name}
                                        </span>
                                      </div>
                                    </Link>
                                  )
                                )}
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </li>
                    {navLinks.slice(1).map((link) => (
                      <li
                        key={link.name}
                        className="relative focus:outline-none focus:ring-0"
                      >
                        <Link
                          href={link.href}
                          className="text-opacity-80 group relative inline-flex h-10 items-center px-3 py-1.5 text-sm font-medium text-foreground hover:text-opacity-100 focus:outline-none focus-visible:ring-0 sm:h-12"
                        >
                          <span>{link.name}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>
              </div>

              {/* Right Section: Search, Actions, Profile */}
              <div className="inline-flex items-center justify-end w-full gap-1 lg:gap-2">
                <div className="self-center w-full">
                  <form>
                    <div className="relative">
                      <div className="inline-flex w-full h-10 py-2 justify-between rounded-2xl border-[1px] bg-transparent gap-1 text-sm border-neutral-700 text-gray-400 focus-within:ring-1 focus-within:ring-slate-500 focus-within:border-slate-500">
                        <input
                          title="search"
                          className="peer/search pl-3 bg-transparent pr-1 border-none ring-0 w-full placeholder:text-neutral-400 focus:outline-none"
                          type="search"
                          placeholder="Search..."
                        />
                        <button
                          type="submit"
                          className="cursor-pointer flex items-center justify-center w-fit border-l border-neutral-700 text-gray-400 px-3"
                        >
                          <Search className="shrink-0 size-4 text-foreground" />
                        </button>
                      </div>
                    </div>
                  </form>
                </div>

                <div className="hidden self-center md:flex">
                  <Link
                    target="_blank"
                    href="https://discord.gg/d48csuWe46"
                    rel="noopener noreferrer"
                  >
                    <button
                      className={`text-white font-semibold py-3 px-6 rounded-2xl flex items-center justify-center gap-3 transition-all duration-300 ease-in-out text-base relative overflow-hidden group cursor-pointer  ${
                        theme === "dark"
                          ? "bg-[#042558] bg-gradient-to-bl from-gray-900 to-foreground hover:bg-[#072a5ec0]"
                          : "text-white hover:bg-[#4752c4] bg-[#5864EE]"
                      }`}
                    >
                      <div className="absolute frutiger-button inset-0 bg-foreground opacity-0 group-hover:opacity-10 transition-opacity duration-300 ease-in-out"></div>
                      <svg
                        width="28"
                        height="22"
                        viewBox="0 0 24 18"
                        fill="currentColor"
                        xmlns="http://www.w3.org/2000/svg"
                        className="relative z-10"
                      >
                        <path d="M19.27 1.33C17.94 0.71 16.5 0.26 15 0a.09.09 0 0 0-.07.03c-.18.33-.39.76-.53 1.09a16.09 16.09 0 0 0-4.8 0c-.14-.34-.35-.76-.54-1.09-.01-.02-.04-.03-.07-.03-1.5.26-2.93.71-4.27 1.33-.01 0-.02.01-.03.02-2.72 4.07-3.47 8.03-3.1 11.95 0 .02.01.04.03.05 1.8 1.32 3.53 2.12 5.24 2.65.03.01.06 0 .07-.02.4-.55.76-1.13 1.07-1.74.02-.04 0-.08-.04-.09-.57-.22-1.11-.48-1.64-.78-.04-.02-.04-.08-.01-.11.11-.08.22-.17.33-.25.02-.02.05-.02.07-.01 3.44 1.57 7.15 1.57 10.55 0 .02-.01.05-.01.07.01.11.09.22.17.33.26.04.03.04.09-.01.11-.52.31-1.07.56-1.64.78-.04.01-.05.06-.04.09.32.61.68 1.19 1.07 1.74.03.02.06.03.09.02 1.72-.53 3.45-1.33 5.25-2.65.02-.01.03-.03.03-.05.44-4.53-.73-8.46-3.1-11.95-.01-.01-.02-.02-.04-.02zM8.52 10.91c-1.03 0-1.89-.95-1.89-2.12s.84-2.12 1.89-2.12c1.06 0 1.9.96 1.89 2.12 0 1.17-.84 2.12-1.89 2.12zm6.97 0c-1.03 0-1.89-.95-1.89-2.12s.84-2.12 1.89-2.12c1.06 0 1.9.96 1.89 2.12 0 1.17-.83 2.12-1.89 2.12z"></path>
                      </svg>
                      <span className="font-medium tracking-wide relative z-10 cursor-pointer">
                        Discord
                      </span>
                    </button>
                  </Link>
                </div>

                <button
                  className={`min-w-fit frutiger-inner text-white bg-[#042558] hover:bg-[#4752c4] inline-flex items-center justify-center whitespace-nowrap rounded-2xl text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 gap-2 transform transition-transform ease-in-out active:scale-95 group border-0 font-medium px-4 md:px-6 py-2 md:py-3 relative overflow-hidden cursor-pointer ${
                    theme === "dark"
                      ? "bg-[#5865F2] bg-gradient-to-bl from-gray-900 to-primary hover:bg-primary"
                      : "bg-[#112544] bg-gradient-to-bl from-gray-900 to-primary hover:bg-primary"
                  }`}
                >
                  <div className="absolute frutiger-button inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-300 ease-in-out"></div>
                  <Upload
                    className="mr-2 inline-block relative z-10"
                    size={16}
                  />
                  <span className="relative z-10 text-xs md:text-sm">
                    Upload
                  </span>
                </button>

                <div
                  className="relative focus:outline-none focus:ring-0"
                  onMouseEnter={() => setIsProfileOpen(true)}
                  onMouseLeave={() => setIsProfileOpen(false)}
                >
                  <button className="flex h-10 w-10 items-center justify-center rounded-full text-foreground hover:bg-[#262626] focus:outline-none sm:h-12 sm:w-12 border border-neutral-700">
                    <User className="h-5 w-5" />
                  </button>
                  <AnimatePresence>
                    {isProfileOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.2 }}
                        className={`absolute z-20 mt-3.5 -mr-14 w-screen max-w-[260px] px-4 sm:px-0 sm:end-0 end-0 rounded-2xl ${
                          theme === "dark" ? "bg-[#262626]" : "bg-white"
                        }`}
                      >
                        <div className="overflow-hidden rounded-3xl shadow-lg ring-opacity-5">
                          <div className="relative grid grid-cols-1 gap-6 px-6 py-7">
                            <MenuItem icon={<UserPlus className="w-5 h-5" />}>
                              Sign Up
                            </MenuItem>
                            <MenuItem
                              icon={<Fingerprint className="w-5 h-5" />}
                            >
                              Sign In
                            </MenuItem>

                            <div className="shrink-0 bg-border bg-gray-500 h-[1px] w-full"></div>

                            <div className="-m-3 flex items-center rounded-lg p-2 transition duration-150 ease-in-out hover:bg-foreground dark:hover:bg-neutral-400/20 cursor-pointer">
                              <div className="flex flex-shrink-0 items-center justify-center text-foreground">
                                <Lightbulb className="w-5 h-5" />
                              </div>
                              <div className="ms-4 text-sm font-medium inline-flex items-center justify-between w-full">
                                Dark Mode
                                <label className="relative inline-flex items-center cursor-pointer">
                                  <input
                                    onClick={toggleTheme}
                                    type="checkbox"
                                    value=""
                                    className="sr-only peer"
                                  />
                                  <div className="group peer ring-0 bg-gray-300 rounded-full outline-none duration-300 after:duration-300 w-14 h-8 shadow-inner peer-checked:bg-gray-300 after:content-[''] after:rounded-full after:absolute after:bg-white after:outline-none after:h-6 after:w-6 after:top-1 after:left-1 peer-checked:after:translate-x-6 peer-hover:after:scale-95"></div>
                                </label>
                                {/* <motion.button
                                  onClick={toggleTheme}
                                  whileHover={{ scale: 1.1 }}
                                  whileTap={{ scale: 0.9 }}
                                  className="p-2 h-10 w-10 flex items-center justify-center rounded-full bg-background text-background"
                                >
                                  <AnimatePresence mode="wait" initial={false}>
                                    <motion.div
                                      key={theme}
                                      initial={{ y: -20, opacity: 0 }}
                                      animate={{ y: 0, opacity: 1 }}
                                      exit={{ y: 20, opacity: 0 }}
                                      transition={{ duration: 0.2 }}
                                    >
                                      {theme === "dark" ? (
                                        <Sun size={20} />
                                      ) : (
                                        <Moon size={20} />
                                      )}
                                    </motion.div>
                                  </AnimatePresence>
                                </motion.button> */}
                              </div>
                            </div>

                            <MenuItem icon={<HelpCircle className="w-5 h-5" />}>
                              FAQ
                            </MenuItem>
                            <MenuItem icon={<HelpCircle className="w-5 h-5" />}>
                              Help
                            </MenuItem>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Top Mobile Navbar */}
      <div
        className={`lg:hidden sticky top-0 z-10 font-popins w-full inline-flex justify-between items-center p-2 shadow-[rgba(17,_17,_26,_0.1)_0px_0px_16px] h-14 ${
          theme === "dark" ? "bg-[#171717]" : "bg-white"
        }`}
      >
        <div className="w-full animate-fade-in">
          <Link
            href="/"
            className="inline-block flex-shrink-0 text-primary-600 w-full text-start mt-[5px] px-1"
          >
            <div className="flex items-center">
              <Image
                src="https://media.cgvizstudio.com/cg-viz-media/images/3DIMLI%20Images/Logo/3DIMLI%20LOGO.svg"
                alt="3DIMLI Logo"
                width={80}
                height={28}
                className="h-7 w-auto"
              />
              <div className="ml-2 flex flex-col justify-center text-[10px] leading-none text-muted-foreground border-l border-gray-700 text-gray-400 pl-2 h-full">
                <span>BETA</span>
                <span>1.0.1</span>
              </div>
            </div>
          </Link>
        </div>
        <div className="px-2 inline-flex border-l items-center justify-center">
          <button>
            <Search className="stroke-[1.3] w-6 h-6 text-foreground" />
          </button>
        </div>
      </div>
    </>
  );
}

// Helper components for Profile Dropdown item
const MenuItem = ({
  icon,
  children,
}: {
  icon: ReactNode;
  children: ReactNode;
}) => (
  <div className="-m-3 flex items-center rounded-2xl p-2 transition duration-150 ease-in-out hover:bg-foreground dark:hover:bg-neutral-400/20 cursor-pointer">
    <div className="flex flex-shrink-0 items-center justify-center text-foreground">
      {icon}
    </div>
    <div className="ms-4 text-sm font-medium">{children}</div>
  </div>
);
