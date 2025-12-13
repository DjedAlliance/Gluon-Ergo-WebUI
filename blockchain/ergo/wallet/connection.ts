import { walletLocalStorage } from '@/components/wallet/ConnectWallet';
import React from 'react';
import { toast } from 'react-toastify';
import { noti_option_close } from '@/components/shared/Notifications/Toast';
import assert from 'assert';
import { ErgoAddress, Network } from '@fleet-sdk/core';


export class WrongNetworkException extends Error { }

/**
 * Wait for wallet extension to be injected into the page
 * Browser extensions load asynchronously, so we need to poll for availability
 */
const waitForWalletExtension = async (maxWaitMs: number = 3000): Promise<boolean> => {
  const startTime = Date.now();
  const pollInterval = 100; // Check every 100ms

  while (Date.now() - startTime < maxWaitMs) {
    if ((window as any).ergoConnector?.nautilus) {
      return true;
    }
    // Wait before next check
    await new Promise(resolve => setTimeout(resolve, pollInterval));
  }
  
  return false;
};

export async function connectNautilusWallet(setWalletConnected: React.Dispatch<React.SetStateAction<boolean | undefined>>, walletName: string | undefined, setWalletName: React.Dispatch<React.SetStateAction<string | undefined>>, setWalletAddress: React.Dispatch<React.SetStateAction<string[] | undefined>>, setIsLoading: React.Dispatch<React.SetStateAction<boolean>>, isMainnet: boolean): Promise<void> {
  setIsLoading(true);

  // Wait for wallet extension to load before checking
  const walletAvailable = await waitForWalletExtension();

  if (!walletAvailable) {
    setIsLoading(false);
    toast.warn('Nautilus wallet not found. Click to install!', {
      ...noti_option_close('nautilus-not-found'),
      onClick: () => window.open('https://chrome.google.com/webstore/detail/nautilus-wallet/gjlmehlldlphhljhpnlddaodbjjcchai/', '_blank'),
    });
    return;
  }

  const ergoConnector = (window as any).ergoConnector;
  const ergo = (window as any).ergo;

  if (!(ergoConnector?.nautilus)) {
    setIsLoading(false);
    toast.warn('Nautilus wallet not found. Click to install!', {
      ...noti_option_close('nautilus-not-found'),
      onClick: () => window.open('https://chrome.google.com/webstore/detail/nautilus-wallet/gjlmehlldlphhljhpnlddaodbjjcchai/', '_blank'),
    });
    return;
  }

  disconnectWallet(setWalletConnected, walletName, setWalletName, setWalletAddress);

  try {
    const res: boolean = await ergoConnector!.nautilus!.connect();
    if (res) {
      assert(ergo !== undefined)

      const address: string = await ergo.get_change_address();

      try {
        if (
          ErgoAddress.getNetworkType(address) !==
          (isMainnet ? Network.Mainnet : Network.Testnet)
        ) {
          throw new WrongNetworkException();
        }

        let addresses: string[] = [];
        try {
          addresses = await ergo.get_used_addresses() || [];
        } catch (err) {
          console.log("Error fetching used addresses:", err);
        }

        console.log("addresses", addresses);

        addresses.unshift(address);
        const uniqueAddresses = [...new Set(addresses)];

        const walletStorageConf: walletLocalStorage = {
          walletConnected: true,
          walletName: 'nautilus',
          walletAddress: uniqueAddresses.length > 0 ? uniqueAddresses : [address]
        };

        localStorage.setItem("walletConfig", JSON.stringify(walletStorageConf));

        setWalletConnected(true);
        setWalletName('nautilus');
        setWalletAddress(uniqueAddresses);
      } catch (error) {
        console.log("There is some issue with the addresses:", error);
      }




      window.document.documentElement.classList.remove(
        'overflow-hidden',
      );

      setIsLoading(false);
    } else {
      setIsLoading(false);
    }
  } catch (error) {
    if (error instanceof WrongNetworkException) {
      console.log('wrong network!');
      disconnectWallet(setWalletConnected, walletName, setWalletName, setWalletAddress);
      setIsLoading(false);
      throw error;
    } else {
      // Handle other errors
      console.error("Failed to connect Nautilus wallet:", error);
      setIsLoading(false);
    }
  }
}

export function connectErgoPayWallet(address: string, setWalletConnected: React.Dispatch<React.SetStateAction<boolean | undefined>>, walletName: string | undefined, setWalletName: React.Dispatch<React.SetStateAction<string | undefined>>, setWalletAddress: React.Dispatch<React.SetStateAction<string[] | undefined>>, isMainnet: boolean): void {

  disconnectWallet(setWalletConnected, walletName, setWalletName, setWalletAddress);

  const walletStorageConf: walletLocalStorage = {
    walletConnected: true,
    walletName: 'ergopay',
    walletAddress: [address]
  }

  localStorage.setItem("walletConfig", JSON.stringify(walletStorageConf));
  setWalletConnected(true);
  setWalletName('ergopay');
  setWalletAddress([address]);

  window.document.documentElement.classList.remove(
    'overflow-hidden',
  );

}



export function disconnectWallet(setWalletConnected: React.Dispatch<React.SetStateAction<boolean | undefined>>, walletName: string | undefined, setWalletName: React.Dispatch<React.SetStateAction<string | undefined>>, setWalletAddress: React.Dispatch<React.SetStateAction<string[] | undefined>>): void {
  localStorage.removeItem('walletConfig');
  sessionStorage.removeItem('uuid');

  setWalletConnected(false);
  setWalletName(undefined);
  setWalletAddress(undefined);

  if (walletName && walletName === 'nautilus') {
    const ergoConnector = (window as any).ergoConnector;
    if (ergoConnector?.nautilus) {
      ergoConnector.nautilus.disconnect();
    }
  }

}
