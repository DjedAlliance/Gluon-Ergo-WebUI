import axios from "axios";
import { getErgoPayServers } from "./ergopayServers";

/**
 * Tries multiple ErgoPay backends and returns
 * the first valid address response.
 */
export async function getErgoPayAddress(
  uuid: string,
  isMainnet: boolean
): Promise<string | undefined> {

  const servers = getErgoPayServers(isMainnet);

  for (const server of servers) {
    try {
      const url = `${server}/ergopay/address/${uuid}`;

      const response = await axios.get(url, {
        timeout: 3000,
      });

      const address = response?.data?.address;

      if (address && address !== "null") {
        return address;
      }
    } catch (error) {
      console.warn(`[ErgoPay] Server unavailable: ${server}`);
    }
  }

  return undefined;
}
