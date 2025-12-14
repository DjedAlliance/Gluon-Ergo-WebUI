/**
 * List of ErgoPay backend servers.
 * Order matters: first is preferred, others are fallbacks.
 */

export function getErgoPayServers(isMainnet: boolean): string[] {
  const servers: string[] = [];

  // Primary (existing NEST / Lilium backend from env)
  const primary = isMainnet
    ? process.env.NEXT_PUBLIC_NEST_MAINNET_API
    : process.env.NEXT_PUBLIC_NEST_TESTNET_API;

  if (primary) {
    servers.push(primary.replace(/[\\/]+$/, ""));
  }

  // Fallback: Spectrum
  servers.push(
    isMainnet
      ? "https://api.spectrum.fi"
      : "https://api-testnet.spectrum.fi"
  );

  return servers;
}
