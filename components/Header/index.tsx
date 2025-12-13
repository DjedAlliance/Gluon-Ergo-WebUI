import React from "react";
import GoldLogoIcon from "@/public/icons/gold-logo.svg";
import ConnectWallet from "@/components/wallet/ConnectWallet";
import { Socket } from "socket.io-client";
import { DefaultEventsMap } from "@socket.io/component-emitter";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";
import classNames from "classnames";
import NetworkPicker from "../wallet/NetworkPicker";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/20/solid";
import { grayButtonsBg, whiteTextsButtons } from "./genericClassNames";
import { Dialog, DialogPanel } from "@headlessui/react";

const SOCIAL_LINKS = {
  docs: "https://docs.stability.nexus/gluon-protocols/gluon-overview/",
  telegram: "https://t.me/gluongold",
  youtube: "https://youtube.com/@gluongold", 
  discord: "https://discord.gg/gluon" 
};

interface IProps {
  currentHref: string;
  socket: Socket<DefaultEventsMap, DefaultEventsMap> | undefined;
}

const Header = (props: IProps) => {
  const router = useRouter();
  const { currentHref, socket } = props;
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState<boolean>(false);

  const renderMobileView = () => {
    return (
      <div className="flex justify-end md:hidden space-x-4">
        {/* Connect Wallet is visible on mobile too */}
        <ConnectWallet socket={socket} />
        <button
          type="button"
          className={classNames(
            "inline-flex items-center justify-center rounded-lg p-2 h-9 w-9",
            grayButtonsBg,
            whiteTextsButtons
          )}
          onClick={() => setIsMobileMenuOpen(true)}
        >
          <span className="sr-only">Open main menu</span>
          <Bars3Icon className="h-6 w-6" aria-hidden="true" />
        </button>
      </div>
    );
  };

  const renderDialog = () => {
    return (
      <Dialog
        className="lg:hidden"
        open={isMobileMenuOpen}
        onClose={setIsMobileMenuOpen}
      >
        <div className="fixed inset-0 z-10" />
        <DialogPanel className="fixed inset-y-0 right-0 z-10 w-full bg-black/90 sm:max-w-sm sm:ring-1 sm:ring-gray-900/10">
          <div className="bg-purplemist px-6 py-6 h-full overflow-y-auto">
            <div className="flex items-center justify-end">
              <button
                type="button"
                className={classNames(
                  "-m-2.5 rounded-md p-2.5",
                  whiteTextsButtons
                )}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <span className="sr-only">Close menu</span>
                <XMarkIcon className="h-6 w-6" aria-hidden="true" />
              </button>
            </div>
            <div className="mt-6 flow-root">
              <div className="-my-6">
                <div className="space-y-5 pb-6 flex flex-col text-white">
                  
                  {/* --- APP NAVIGATION --- */}
                  <p className="text-gray-500 text-xs font-bold uppercase tracking-wider mb-2 mt-4">Application</p>
                  <Link
                    href="fission"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={classNames(
                      currentHref === "/app/fission" ? "text-gluongold" : "text-white",
                      "hover:text-cowboy block text-lg font-medium"
                    )}
                  >
                    Fission
                  </Link>
                  <Link
                    href="fusion"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={classNames(
                      currentHref === "/app/fusion" ? "text-gluongold" : "text-white",
                      "hover:text-cowboy block text-lg font-medium"
                    )}
                  >
                    Fusion
                  </Link>
                  <Link
                    href="transmuteToGold"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={classNames(
                      currentHref === "/app/transmuteToGold" ? "text-gluongold" : "text-white",
                      "hover:text-cowboy block text-lg font-medium"
                    )}
                  >
                    Transmute to Gold
                  </Link>
                  <Link
                    href="transmuteFromGold"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={classNames(
                      currentHref === "/app/transmuteFromGold" ? "text-gluongold" : "text-white",
                      "hover:text-cowboy block text-lg font-medium"
                    )}
                  >
                    Transmute from Gold
                  </Link>

                  <div className="w-full bg-neutraldark h-0.5 my-4" />

                  {/* --- FOOTER LINKS MOVED HERE --- */}
                  <p className="text-gray-500 text-xs font-bold uppercase tracking-wider mb-2">Community</p>
                  
                  <Link href={SOCIAL_LINKS.docs} target="_blank" className="text-white hover:text-gluongold block">
                    Documentation
                  </Link>
                  <Link href={SOCIAL_LINKS.telegram} target="_blank" className="text-white hover:text-gluongold block">
                    Telegram
                  </Link>
                  <Link href={SOCIAL_LINKS.youtube} target="_blank" className="text-white hover:text-gluongold block">
                    YouTube
                  </Link>
                  <Link href={SOCIAL_LINKS.discord} target="_blank" className="text-white hover:text-gluongold block">
                    Discord
                  </Link>

                  <div className="w-full bg-neutraldark h-0.5 my-4" />
                  
                  <div className="flex flex-row items-center justify-between mb-4">
                    <NetworkPicker />
                    <ConnectWallet socket={socket} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </DialogPanel>
      </Dialog>
    );
  };

  return (
    <header className="grid grid-cols-7 items-center mx-3 py-4">
      <div className="col-span-3 items-center space-x-4 content-center text-lg flex">
        {/* Top Left Section: LOGO */}
        <Link className="ml-3 mr-2" href={"/"}>
          <Image src={GoldLogoIcon} alt="logo" width="120" height="32" />
        </Link>
        
        {/* FIX: Changed 'sm:block' to 'md:block' to HIDE these links on mobile/tablets */}
        <div className="hidden md:block flex flex-row space-x-5 pl-2">
          <Link
            href="/app/fission"
            className={classNames(
              router.pathname.includes("/app")
                ? "text-gluongold font-medium"
                : "font-thin text-gray-900",
              "text-sm"
            )}
          >
            Reactor
          </Link>
          <Link
            href={SOCIAL_LINKS.docs}
            target="_blank"
            className={classNames(
              router.pathname === "/docs"
                ? "text-gluongold font-medium"
                : "font-thin text-gray-400",
              "text-sm"
            )}
          >
            Docs
          </Link>
        </div>
      </div>

      {/* Desktop Right Section */}
      <div className="hidden md:flex items-center col-span-4 flex-row space-x-4 justify-end">
        <NetworkPicker />
        <ConnectWallet socket={socket} />
      </div>

      {/* Mobile Menu Button */}
      <div className="md:hidden col-span-4">
        {renderMobileView()}
        {renderDialog()}
      </div>
    </header>
  );
};

export default Header;