import React from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { 
  ArrowsPointingOutIcon, // Fission (Split)
  ArrowsPointingInIcon,  // Fusion (Combine)
  ArrowDownTrayIcon,     // To Gold
  ArrowUpTrayIcon        // From Gold
} from "@heroicons/react/24/solid";

const MobileBottomNav = () => {
  const router = useRouter();

  const isActive = (path: string) => router.pathname.includes(path);

  const navItems = [
    {
      name: "Fission",
      href: "/app/fission",
      icon: <ArrowsPointingOutIcon className="w-6 h-6 mb-1" />,
    },
    {
      name: "Fusion",
      href: "/app/fusion",
      icon: <ArrowsPointingInIcon className="w-6 h-6 mb-1" />,
    },
    {
      name: "To Gold",
      href: "/app/transmuteToGold",
      icon: <ArrowDownTrayIcon className="w-6 h-6 mb-1" />,
    },
    {
      name: "From Gold",
      href: "/app/transmuteFromGold",
      icon: <ArrowUpTrayIcon className="w-6 h-6 mb-1" />,
    },
  ];

  return (
    <div className="fixed bottom-0 left-0 z-50 w-full h-16 bg-[#2B2935] border-t border-gray-700 md:hidden">
      <div className="grid h-full max-w-lg grid-cols-4 mx-auto font-medium">
        {navItems.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            className={`inline-flex flex-col items-center justify-center px-5 hover:bg-gray-800 group ${
              isActive(item.href) ? "text-gluongold" : "text-gray-400"
            }`}
          >
            {item.icon}
            <span className="text-[10px] text-center leading-none">{item.name}</span>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default MobileBottomNav;