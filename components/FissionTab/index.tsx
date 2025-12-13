import ArrowDownIcon from "@/public/icons/arrow-down.svg";
import ConversionBox from "../widgets/ConversionBox";
import Image from "next/image";

import styles from "@/styles/TokenBox.module.css";
import { FC, useEffect, useState } from "react";
import FeesAndSlippage from "../shared/FeesAndSlippage";
import { rateLimitedCoinGeckoERGUSD } from "@/blockchain/ergo/wallet/utils";
import ErrorComponent from "../shared/ErrorComponent";
import { getFissionPrice } from "@/blockchain/ergo/apiHelper";
import { ergsToNanoErgs, UIFriendlyValue } from "@/blockchain/ergo/walletUtils/utils";
import { getNeutronId, getProtonId } from "@/common/constants";

interface FissionTabProps {
  handleSubmit: any;
  baseCurrency?: string;
  maxAmount?: number;
  isMainnet: boolean;
  amount?: any;
  handleAmountChange?: any;
  currencyShown?: any;
  isError?: any;
  setAmount?: any;
  currentPage?: string;
}

const FissionTab: FC<FissionTabProps> = ({
  handleSubmit,
  maxAmount,
  isMainnet,
  amount,
  handleAmountChange,
  currencyShown,
  isError,
  setAmount,
  currentPage,
}) => {
  const [exchangeRate, setExchangeRate] = useState(0);
  const [fissionRatio, setFissionRatio] = useState<string>("");
  const [neutronAmount, setNeutronAmount] = useState(0);
  const [protonAmount, setProtonAmount] = useState(0);

  useEffect(() => {
    const fetchRate = async () => {
      const getPrice = await rateLimitedCoinGeckoERGUSD();
      const rate = await getPrice();
      setExchangeRate(rate);
    };
    fetchRate();
  }, []);

  useEffect(() => {
    const fetchFissionRatio = async () => {
      if (!amount || amount <= 0) {
        setFissionRatio("");
        setNeutronAmount(0);
        setProtonAmount(0);
        return;
      }

      try {
        const inputValue = ergsToNanoErgs(amount);
        const price = await getFissionPrice(isMainnet, inputValue);
        
        const neutronId = getNeutronId(isMainnet);
        const protonId = getProtonId(isMainnet);

        // Find neutron (GAU) data
        const neutron = price.data.find(
          (item: { id: string }) => item.id === neutronId
        );
        const neutronPrice = neutron ? neutron.price : 0;

        // Find proton (GAUC) data
        const proton = price.data.find(
          (item: { id: string }) => item.id === protonId
        );
        const protonPrice = proton ? proton.price : 0;

        const neutronAmountUI = UIFriendlyValue(neutronPrice);
        const protonAmountUI = UIFriendlyValue(protonPrice);

        setNeutronAmount(neutronAmountUI);
        setProtonAmount(protonAmountUI);

        // Calculate ratio (normalize to 1 : x format)
        if (neutronAmountUI > 0 && protonAmountUI > 0) {
          const ratio = protonAmountUI / neutronAmountUI;
          setFissionRatio(`1 : ${ratio.toFixed(4)}`);
        } else {
          setFissionRatio("");
        }
      } catch (error) {
        console.error("Error fetching fission ratio:", error);
        setFissionRatio("");
      }
    };

    fetchFissionRatio();
  }, [amount, isMainnet]);

  const convertedAmount = amount * exchangeRate;

  return (
    <form onSubmit={handleSubmit} className={styles.tokenPurchaseForm}>
      <div className="input-group">
        <div className={styles.detailContainer}>
          <div className={styles.detailContainerRow}>
            <label
              htmlFor="payment-amount-static"
              className={"text-sm text-graytext"}
            >
              Pay
            </label>
            {/* Use a span or a read-only input to display the currency */}
            <div className={"text-sm flex space-x-2"}>
              <p className={styles.detailContainerActionLabel}>
                {" "}
                Balance: {maxAmount ?? 0} {currencyShown}{" "}
              </p>
              <p
                className={"bg-gluongold/50 px-2 py-0.5 rounded-lg cursor-pointer"}
                onClick={() => setAmount(maxAmount)}
              >
                {" "}
                Max
              </p>
            </div>
          </div>
          <div className={"flex items-center px-3"}>
            <input
              type="number"
              value={amount}
              onChange={handleAmountChange}
              placeholder="Enter amount"
              className={"bg-transparent text-2xl focus:outline-none"}
            />
            <p id="payment-amount-static" className={"text-2xl"}>
              {currencyShown}
            </p>
          </div>
        </div>
      </div>

      {/* Fission Ratio Display */}
      {fissionRatio && (
        <div className="flex items-center justify-center py-2 px-4 bg-gray-800/30 rounded-lg border border-gray-700/50">
          <div className="flex items-center space-x-2 text-sm">
            <span className="text-graytext">Fission Ratio (GAU : GAUC):</span>
            <span className="font-semibold text-gluonold">{fissionRatio}</span>
          </div>
        </div>
      )}

      <ErrorComponent isError={isError} amount={amount} maxAmount={maxAmount} />
      <Image src={ArrowDownIcon} alt="arrow down" width="28" height="28" />
      <ConversionBox
        inputValue={amount}
        isMainnet={isMainnet}
        baseCurrency={currencyShown}
        currentPage={currentPage}
      />
      <FeesAndSlippage />

      <button
        type="submit"
        className={
          "bg-gluongold w-full flex justify-center py-2 rounded-md font-semibold tracking-wider text-purplemist"
        }
        disabled={isError}
      >
        Initiate Fission
      </button>
    </form>
  );
};

export default FissionTab;
