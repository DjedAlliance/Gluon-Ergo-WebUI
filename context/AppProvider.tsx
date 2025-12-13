import React, { useState, ReactNode, useEffect } from 'react';
import AppContext, { AppContextType } from './AppContext';
import { Asset } from '@/types/nodeApi';

interface AppProviderProps {
  children: ReactNode;
}

interface Token {
  tokenId: string;
  amount: number;
  decimals: number;
  name: string;
  tokenType: string;
  usdValue: number;
}

const AppProvider: React.FC<AppProviderProps> = ({ children }) => {
  const jsonData = `[]`;
  const initialData: Asset[] = JSON.parse(jsonData).map((asset: Asset) => ({
    ...asset,
    price: 0, // Set the initial price to 0
  }));

  const [walletAssets, setWalletAssetsState] = useState<Token[]>(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('walletAssets');
      return stored ? JSON.parse(stored) : [];
    }
    return [];
  });
  const [assets, setAssets] = useState<Asset[]>(initialData);
  const [ergBalance, setErgBalanceState] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('ergBalance');
      return stored || "0";
    }
    return "0";
  });
  const [ergUSDValue, setErgUSDValueState] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('ergUSDValue');
      return stored || "0";
    }
    return "0";
  });

  const setWalletAssets = (value: Token[]) => {
    setWalletAssetsState(value);
    if (typeof window !== 'undefined') {
      localStorage.setItem('walletAssets', JSON.stringify(value));
      const channel = new BroadcastChannel('wallet-sync');
      channel.postMessage({ type: 'walletAssets', value });
      channel.close();
    }
  };

  const setErgBalance = (value: string) => {
    setErgBalanceState(value);
    if (typeof window !== 'undefined') {
      localStorage.setItem('ergBalance', value);
      const channel = new BroadcastChannel('wallet-sync');
      channel.postMessage({ type: 'ergBalance', value });
      channel.close();
    }
  };

  const setErgUSDValue = (value: string) => {
    setErgUSDValueState(value);
    if (typeof window !== 'undefined') {
      localStorage.setItem('ergUSDValue', value);
      const channel = new BroadcastChannel('wallet-sync');
      channel.postMessage({ type: 'ergUSDValue', value });
      channel.close();
    }
  };

  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'walletAssets' && e.newValue) {
        setWalletAssetsState(JSON.parse(e.newValue));
      } else if (e.key === 'ergBalance') {
        setErgBalanceState(e.newValue || "0");
      } else if (e.key === 'ergUSDValue') {
        setErgUSDValueState(e.newValue || "0");
      }
    };

    const channel = new BroadcastChannel('wallet-sync');
    channel.onmessage = (event) => {
      const { type, value } = event.data;
      if (type === 'ergBalance') {
        setErgBalanceState(value);
      } else if (type === 'ergUSDValue') {
        setErgUSDValueState(value);
      } else if (type === 'walletAssets') {
        setWalletAssetsState(value);
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      channel.close();
    };
  }, []);


  const contextValue: AppContextType = {
    walletAssets,
    setWalletAssets,
    assets,
    setAssets,
    ergBalance,
    setErgBalance,
    ergUSDValue,
    setErgUSDValue,
  };

  return (
    <AppContext.Provider value={contextValue}>
      {children}
    </AppContext.Provider>
  );
};

export default AppProvider;
