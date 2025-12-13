import { Configuration, DefaultApiFactory } from "./explorerApi";
import { ErgoAddress, Network } from "@fleet-sdk/core";

export const NODE_API_URL = (isMainnet: boolean): string =>
  (isMainnet
    ? process.env.NEXT_PUBLIC_MAINNET_NODE_URL
    : process.env.NEXT_PUBLIC_TESTNET_NODE_URL)!?.replace(/[\\/]+$/, "");
export const EXPLORER_API_URL = (isMainnet: boolean): string =>
  (isMainnet
    ? process.env.NEXT_PUBLIC_MAINNET_API_URL
    : process.env.NEXT_PUBLIC_TESTNET_API_URL)!?.replace(/[\\/]+$/, "");
export const EXPLORER_URL = (isMainnet: boolean): string =>
  (isMainnet
    ? process.env.NEXT_PUBLIC_MAINNET_EXPLORER_URL
    : process.env.NEXT_PUBLIC_TESTNET_EXPLORER_URL)!?.replace(/[\\/]+$/, "");

export const PROXY_ADDRESS = (isMainnet: boolean): string => {
  const ergoTree = process.env.NEXT_PUBLIC_PROXY_ERGO_TREE;
  if (!ergoTree) {
    return 'dummy_address'; // Placeholder for missing env var
  }
  return isMainnet
    ? ErgoAddress.fromErgoTree(ergoTree, Network.Mainnet).toString()
    : ErgoAddress.fromErgoTree(ergoTree, Network.Testnet).toString();
};

export const HODL_ERG_TOKEN_ID = (isMainnet: boolean): string =>
  isMainnet
    ? process.env.NEXT_PUBLIC_MAINNET_HODL_ERG || 'dummy_hodl_mainnet'
    : process.env.NEXT_PUBLIC_TESTNET_HODL_ERG || 'dummy_hodl_testnet';
export const BANK_SINGLETON_TOKEN_ID = (isMainnet: boolean): string =>
  isMainnet
    ? process.env.NEXT_PUBLIC_MAINNET_BANK_SINGLETON || 'dummy_bank_mainnet'
    : process.env.NEXT_PUBLIC_TESTNET_BANK_SINGLETON || 'dummy_bank_testnet';
export const MIN_TX_OPERATOR_FEE = process.env.NEXT_PUBLIC_MIN_TX_OPERATOR_FEE || '1000000';
export const MIN_MINER_FEE: bigint = BigInt(process.env.NEXT_PUBLIC_MIN_MINER_FEE || '1000000');

export const UIMultiplier: bigint = BigInt(1e9);
export const precisionBigInt: bigint = BigInt(1000000);
export const precision: number = 1000000;

export const apiPrecisionBigInt: bigint = BigInt(1e9);
export const apiPrecision: number = 1e9;

export const explorerClient = (isMainnet: boolean) => {
  const explorerConf = new Configuration({
    basePath: EXPLORER_API_URL(isMainnet),
  });
  return DefaultApiFactory(explorerConf);
};
export const NEXT_PUBLIC_NEST_API_URL = (isMainnet: boolean) =>
  (isMainnet
    ? process.env.NEXT_PUBLIC_NEST_MAINNET_API || 'http://localhost:3000'
    : process.env.NEXT_PUBLIC_NEST_TESTNET_API || 'http://localhost:3000')?.replace(/[\\/]+$/, "");

export const GLUONW_NODE_API_URL = (isMainnet: boolean): string =>
  (isMainnet
    ? process.env.NEXT_PUBLIC_NEXT_MAINNET_GLUONW || 'http://localhost:3000'
    : process.env.NEXT_PUBLIC_NEXT_TESTNET_GLUONW || 'http://localhost:3000')?.replace(/[\\/]+$/, "");

export const GLUON_PROTON_ADDRESS = (isMainnet: boolean): string =>
  (isMainnet
    ? process.env.NEXT_PUBLIC_MAINNET_PROTON || 'dummy_proton_mainnet'
    : process.env.NEXT_PUBLIC_TESTNET_PROTON || 'dummy_proton_testnet');

export const GLUON_NEUTRON_ADDRESS = (isMainnet: boolean): string =>
  (isMainnet
    ? process.env.NEXT_PUBLIC_MAINNET_NEUTRON || 'dummy_neutron_mainnet'
    : process.env.NEXT_PUBLIC_TESTNET_NEUTRON || 'dummy_neutron_testnet');
