"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/utils/helpers/cn";
import { navItems, RenderNavItem } from "@/components/Element/navbar/NavHelper";
import { usePathname } from "next/navigation";
import HamburgerButton from "./HamburgerButton";
import { useTailwindBreakpoint } from "@/utils/hooks/useTailwindBreakpoint";
import { useLocalStorage } from "@/utils/hooks/useLocalStorage";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";

const fetchNotifications = async () => {
  const res = await axios.get("https://pionir.ugm.ac.id/strapi/api/notifkasis");
  return res.data.data;
};

export const Navbar = () => {
  const [hasNotification, setHasNotification] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { isLg } = useTailwindBreakpoint();
  const pathname = usePathname();

  const [readNotifications, setReadNotifications] = useLocalStorage("read-notifications", {});

  const { data: notificationData } = useQuery({
    queryKey: ["notifikasi"],
    queryFn: fetchNotifications,
    staleTime: 5 * 60 * 1000,
    refetchInterval: 5 * 60 * 1000,
  });

  // Notification State Checking
  useEffect(() => {
    if (readNotifications === null || !notificationData) {
      setHasNotification(true);
      return;
    }
    const unreadExists = notificationData.some((notif) => {
      const isRead = readNotifications[notif.id];
      return !isRead;
    });
    setHasNotification(unreadExists);
  }, [readNotifications, notificationData]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Hide Navbar for included routes
  if (pathname?.includes("/permainan")) {
    return null;
  }

  const centerNavItems = navItems.filter(
    (it) =>
      !(
        (Array.isArray(it.type) ? it.type : [it.type]).includes("notifikasi") ||
        (Array.isArray(it.type) ? it.type : [it.type]).includes("permainan")
      ),
  );

  const rightNavItems = navItems.filter((it) =>
    (Array.isArray(it.type) ? it.type : [it.type]).some((t) =>
      ["notifikasi", "permainan"].includes(t),
    ),
  );

  return (
    <div className="text-neutral-1000 flex w-full justify-center">
      <nav
        className={cn([
          "fixed top-0 left-0 z-[79] w-full rounded-b-[1rem] bg-white px-5 py-5 shadow-sm drop-shadow-lg transition-all duration-400 ease-in-out 2xl:px-8 2xl:py-6",
          isScrolled && "transform-origin-top top-6 scale-[0.96] rounded-[1rem] !py-5",
          isScrolled && isMenuOpen && "rounded-b-none max-md:py-5",
        ])}
      >
        <div className="mx-auto flex w-full items-center justify-between">
          {/* Left: Logo */}
          <div className="flex items-center">
            <Link
              href="/"
              onNavigate={() => setIsMenuOpen(false)}
              className="relative flex h-full items-center space-x-2"
            >
              <div className="relative aspect-square h-full w-[7vw] sm:w-[5vw] md:w-[3.5vw] lg:mb-[0.2rem] lg:w-[2.6vw] xl:mb-0 xl:w-9">
                <Image
                  src="/2025/porsenigama/logo-porsenigama.webp"
                  alt="Porsenigama Logo"
                  width={1000}
                  height={1000}
                  className="aspect-square object-contain"
                />
              </div>
            </Link>
          </div>

          {/* center navitems */}
          <div className="hidden flex-1 items-center justify-center lg:flex">
            <div className="flex items-center justify-center space-x-2">
              {centerNavItems.map((item, index) => (
                <div key={item.href} className="px-2">
                  <RenderNavItem
                    item={item}
                    index={index}
                    hasNotification={hasNotification}
                    pathname={pathname}
                    onNavigate={() => setIsMenuOpen(false)}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Mobile dropdown */}
          <div
            className={cn(
              "absolute left-0 w-full space-y-4 rounded-b-[1rem] bg-white px-4 py-7 transition-all duration-400 ease-in-out lg:hidden lg:px-0",
              isMenuOpen
                ? "visible top-full -translate-y-4 opacity-100"
                : "invisible top-[70%] rounded-b-[1rem] opacity-0",
            )}
          >
            {navItems.map((item, index) => (
              <div key={item.href} className="flex w-full justify-center px-2">
                <RenderNavItem
                  item={item}
                  index={index}
                  hasNotification={hasNotification}
                  pathname={pathname}
                  onNavigate={() => setIsMenuOpen(false)}
                />
              </div>
            ))}
          </div>

          {/* Right: notification & permainan buttons */}
          <div className="flex items-center">
            <div className="hidden lg:flex lg:items-center lg:space-x-2">
              {rightNavItems.map((item, index) => (
                <div key={item.href} className="px-1">
                  <RenderNavItem
                    item={item}
                    index={index}
                    hasNotification={hasNotification}
                    pathname={pathname}
                    onNavigate={() => setIsMenuOpen(false)}
                  />
                </div>
              ))}
            </div>

            <div className="flex items-center justify-center pr-2 lg:hidden">
              <HamburgerButton isOpen={isMenuOpen} setIsOpen={setIsMenuOpen} />
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
};
