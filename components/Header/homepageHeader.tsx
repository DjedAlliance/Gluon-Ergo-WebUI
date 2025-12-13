import React from "react";
import GoldLogoIcon from "@/public/icons/gold-logo.svg";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";
import classNames from "classnames";
import { applicationConfig } from "../SocialIcons";

interface IProps {
  currentHref: string;
}

const HomepageHeader = (props: IProps) => {
  const router = useRouter();

  return (
    <header className="flex items-center justify-between mx-4 py-3 whitespace-nowrap">
  <div className="flex items-center gap-6 text-lg">
    <Link href="/">
      <Image src={GoldLogoIcon} alt="logo" width="160" height="40" priority />
    </Link>

    <div className="hidden md:flex items-center gap-5">
      <Link
        href={applicationConfig.social.docs}
        className={classNames(
          "text-sm transition-colors",
          router.pathname === "/docs"
            ? "text-green-500 font-medium"
            : "text-gray-400 hover:text-yellow-400"
        )}
      >
        Docs
      </Link>

      <Link
        href={applicationConfig.social.github}
        className="text-sm text-gray-400 hover:text-yellow-400 transition-colors"
      >
        GitHub
      </Link>

      <Link
        href={applicationConfig.social.discord}
        className="text-sm text-gray-400 hover:text-yellow-400 transition-colors"
      >
        Discord
      </Link>
    </div>
  </div>

  <Link
    href="/app/fission"
    className="px-4 py-1.5 bg-gluongold text-sm rounded-md text-purplemist font-medium"
  >
    Launch App
  </Link>
</header>

  );
};

export default HomepageHeader;
