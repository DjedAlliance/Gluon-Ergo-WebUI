// MEGA-FIX VERSION (v4)
// This includes EVERY missing export to stop the crashes.

export const UIMultiplier: bigint = BigInt(1e9);
export const precisionBigInt: bigint = BigInt(1000000);

// --- FEES ---
export const MIN_TX_OPERATOR_FEE = "1100000";
export const MIN_MINER_FEE: bigint = BigInt(1100000);

// --- TOKEN IDs ---
export const NEUTRON_TOKEN_ID = (isMainnet: boolean): string =>
  isMainnet
    ? "886b7721bef42f60c6317d37d8752da8aca01898cae7dae61808c4a14225edc8"
    : "574dd4d0f56150a9150e6d4d2ba0c2f84e85ed1b218bdf59f561f93d7abb3da1";

export const PROTON_TOKEN_ID = (isMainnet: boolean): string =>
  isMainnet
    ? "9944ff273ff169f32b851b96bbecdbb67f223101c15ae143de82b3e7f75b19d2"
    : "fd2ee52d55fcf235e25a8306139d6e105ac250b8bd6167d7289431765f3e229b";

export const NEUTRON_NAME = "GAU";
export const PROTON_NAME = "GAUC";

export const BANK_SINGLETON_TOKEN_ID = (isMainnet: boolean): string =>
    isMainnet 
    ? "6e9c85c4be018b1308ddf034baf1406490e2a9dd406c01591bd6df41e98b6057"
    : "142a10ec641cfa67828f93dff63291d51236458263de22f136f3e786871d97df";

// --- ADDRESSES ---
// Fixes "PROXY_ADDRESS is not a function"
export const PROXY_ADDRESS = (isMainnet: boolean): string =>
  isMainnet
    ? "9h..." // Placeholder
    : "9h..."; // Placeholder

// --- URLs (The Critical Fixes) ---

// Fixes "EXPLORER_URL is not a function"
export const EXPLORER_URL = (isMainnet: boolean): string =>
  isMainnet
    ? "https://explorer.ergoplatform.com"
    : "https://testnet.ergoplatform.com";

// Fixes "EXPLORER_API_URL is not a function"
export const EXPLORER_API_URL = (isMainnet: boolean): string =>
  isMainnet
    ? "https://explorer-api.ergohost.io"
    : "https://api-testnet.ergoplatform.com";

// Fixes "NEXT_PUBLIC_NEST_API_URL is not a function" (Your latest error)
export const NEXT_PUBLIC_NEST_API_URL = (isMainnet: boolean): string =>
  isMainnet
    ? "https://nest-api.liliumergo.io"
    : "https://nest-api-testnet.liliumergo.io";

// Extra safety: Sometimes called just API_URL
export const API_URL = EXPLORER_API_URL;