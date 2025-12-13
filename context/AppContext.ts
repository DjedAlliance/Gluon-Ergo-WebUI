import { createContext } from 'react';

export interface AccountType {
  avatar?: string;
  name?: string;
  msig_address: string;
  balance?: number;
}

export interface AppContextType {
  walletAssets: any;
  setWalletAssets: any;
  assets: any;
  setAssets: any;
  ergBalance: string;
  setErgBalance: any;
  ergUSDValue: string;
  setErgUSDValue: any;
}

const initialAppContext: AppContextType = {
  walletAssets: undefined,
  setWalletAssets: () => {},
  assets: undefined,
  setAssets: () => {},
  ergBalance: "0",
  setErgBalance: () => {},
  ergUSDValue: "0",
  setErgUSDValue: () => {},
};

const AppContext = createContext<AppContextType>(initialAppContext);

export default AppContext;
