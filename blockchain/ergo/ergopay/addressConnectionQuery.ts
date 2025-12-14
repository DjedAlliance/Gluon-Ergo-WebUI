// import axios from 'axios';
// import {NEXT_PUBLIC_NEST_API_URL} from "@/blockchain/ergo/constants";


// export async function addressConnectionQuery(uuid: string, isMainnet: boolean): Promise<string | undefined> {
//   try{
//     const URL = `${NEXT_PUBLIC_NEST_API_URL(isMainnet)}/ergopay/address/${uuid}`;
//     const response = await axios.get(URL);
//     const address = response.data.address;
//     return address === "null" ? undefined : address;
//   } catch (error) {
//     console.error(error);
//     return undefined;
//   }
// }


import { getErgoPayAddress } from "./getErgoPayAddress";

/**
 * Returns ErgoPay address for given UUID.
 * Uses automatic fallback between multiple servers.
 */
export async function addressConnectionQuery(
  uuid: string,
  isMainnet: boolean
): Promise<string | undefined> {
  try {
    return await getErgoPayAddress(uuid, isMainnet);
  } catch (error) {
    console.error("[ErgoPay] Failed to resolve address", error);
    return undefined;
  }
}
