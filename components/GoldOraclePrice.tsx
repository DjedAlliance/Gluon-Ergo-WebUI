import axios from "axios";
import { useEffect, useState } from "react";

const goldPoolNft = "3c45f29a5165b030fdb5eaf5d81f8108f9d8f507b31487dd51f4ae08fe07cf4a";
const poolUrl = `https://api.ergoplatform.com/api/v1/boxes/unspent/byTokenId/${goldPoolNft}?limit=1`;

export default function GoldOraclePrice() {
  const [price, setPrice] = useState<number | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    const refresh = async () => {
      try {
        const { data } = await axios.get(poolUrl, {
          signal: controller.signal,
          timeout: 10000,
        });
        // The GoldPool box stores nanoERG per kilogram in R4.
        const rate = Number(data.items[0]?.additionalRegisters?.R4?.renderedValue);
        setPrice(Number.isSafeInteger(rate) && rate > 0 ? rate / 1e12 : null);
      } catch {
        setPrice(null);
      }
    };

    refresh();
    const interval = setInterval(refresh, 60000);
    return () => {
      controller.abort();
      clearInterval(interval);
    };
  }, []);

  return (
    <a
      href="https://explorer.ergoplatform.com/en/oracle-pool-state/xauerg"
      className="text-center text-sm text-gluongold hover:underline"
    >
      Gold oracle: {price === null ? "Unavailable" : `${price.toFixed(4)} ERG/g`}
    </a>
  );
}
