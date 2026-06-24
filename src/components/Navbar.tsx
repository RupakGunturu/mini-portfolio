"use client"
import { cn } from "@/lib/utils";


import {
  Briefcase,
  FolderGit2,
  GraduationCap,
  HomeIcon,
  LightbulbIcon,
  Mail,
  MoreHorizontal,

  User,
} from 'lucide-react';

import { Dock, DockIcon, DockItem, DockLabel } from '@/components/animation/DockAnimation';

import Link from "next/link";
import { useEffect, useState, useRef, useMemo } from "react";
import FramerWrapper from "./animation/FramerWrapper";
import { usePathname } from "next/navigation";
import { useScrollContainer } from "@/lib/scroll-context";
import ThemeToggle from "./layout/ThemeToggle";

const data = [
  {
    title: 'Home',
    icon: (
      <HomeIcon className='h-full w-full ' />
    ),
    href: '/',
  },
  {
    title: 'About',
    icon: (
      <User className='h-full w-full ' />
    ),
    href: '/about',
  },
  {
    title: 'Skills',
    icon: (
      <LightbulbIcon className='h-full w-full ' />
    ),
    href: '/skills',
  },
  {
    title: 'Education',
    icon: (
      <GraduationCap className='h-full w-full ' />
    ),
    href: '/education',
  },
  {
    title: 'Projects',
    icon: (
      <FolderGit2 className='h-full w-full ' />
    ),
    href: '/projects',
  },

  {
    title: 'Contact us',
    icon: (
      <Mail className='h-full w-full ' />
    ),
    href: '/contact',
  },
  {
    title: 'More',
    icon: (
      <MoreHorizontal className='h-full w-full ' />
    ),
    href: '/more',
  },
];

const Navbar = () => {

  const [show, setShow] = useState(true);
  const lastScrollY = useRef(0);
  const pathname = usePathname()
  const containerRef = useScrollContainer();

  useEffect(() => {
    const container = containerRef?.current;
    if (!container) return;

    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const currentScrollY = container.scrollTop;

          if (currentScrollY > lastScrollY.current && currentScrollY > 50) {
            // Scrolling down
            setShow(false);
          } else if (currentScrollY < lastScrollY.current) {
            // Scrolling up
            setShow(true);
          }

          lastScrollY.current = currentScrollY;
          ticking = false;
        });

        ticking = true;
      }
    };

    container.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      container.removeEventListener('scroll', handleScroll);
    };
  }, [containerRef]);


  // Memoizing the Dock component prevents unnecessary re-renders when the parent Navbar's visibility state changes (e.g., on scroll).
  // This avoids expensive re-initialization of Framer Motion values in the Dock items.
  const dockContent = useMemo(() => (
    <Dock className='items-end pb-2 sm:pb-3 rounded-full scale-75 sm:scale-100'>
      {data.map((item, idx) => (
        <Link href={item.href} key={idx} className="flex">
          <DockItem
            className={cn("aspect-square rounded-full bg-gray-200 dark:bg-neutral-800", pathname === item.href && " bg-gray-100 !border !border-primary-sky")}
          >
            <DockLabel >{item.title}</DockLabel>
            <DockIcon className={cn(pathname === item.href && "text-[#2f7df4]")}>{item.icon}</DockIcon>
          </DockItem>
        </Link>
      ))}
    </Dock>
  ), [pathname]);

  const validRoutes = ['/', '/about', '/skills', '/education', '/projects', '/contact', '/more', '/blogs', '/tips', '/tools'];

  return (
    !validRoutes.includes(pathname) ? null :
    <>
    <div className={cn(
      "fixed top-2 sm:top-5 left-1/2 -translate-x-1/2 px-0 sm:px-5 w-fit bg-transparent z-[999] transition-all duration-500 ease-in-out",
      show ? "translate-y-0 opacity-100" : "-translate-y-20 opacity-0 pointer-events-none"
    )}>
      {dockContent}
    </div>
    <div className={cn(
      "fixed top-2 sm:top-5 right-4 sm:right-8 z-[999] transition-all duration-500 ease-in-out",
      show ? "translate-y-0 opacity-100" : "-translate-y-20 opacity-0 pointer-events-none"
    )}>
      <ThemeToggle />
    </div>
    </>
  );
};

export default Navbar;
