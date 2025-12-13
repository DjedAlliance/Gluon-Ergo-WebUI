"use client";

import React from "react";
import GoldLogoIcon from "@/public/icons/gold-logo.svg";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import classNames from "classnames";
import { applicationConfig } from "../SocialIcons";

interface IProps {
  currentHref?: string;
}

const HomepageHeader = (_props: IProps) => {
  const pathname = usePathname();

  return (
    <header className="flex items-center justify-between px-4 py-4">
      {/* Left Section */}
      <div className="flex items-center gap-4">
        <Link href="/">
          <Image
            src={GoldLogoIcon}
            alt="Djed"
            className="h-10 w-auto sm:h-12"
            priority
          />
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          {[
            { label: "Docs", href: applicationConfig.social.docs },
            { label: "Github", href: applicationConfig.social.github },
            { label: "Discord", href: applicationConfig.social.discord },
          ].map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={classNames(
                pathname === item.href
                  ? "text-yellow-500 font-medium"
                  : "text-gray-500 hover:text-yellow-400",
                "text-sm transition-colors"
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>

      {/* Right Section */}
      <Link
        href="/app/fission"
        className="rounded-md bg-yellow-500 px-5 py-2 text-sm font-medium text-black hover:bg-yellow-400 transition-colors"
      >
        Launch App
      </Link>
    </header>
  );
};

export default HomepageHeader;

