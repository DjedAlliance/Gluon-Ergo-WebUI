import {
  installNautilus,
  noti_option_close,
  txSubmmited,
} from "@/components/shared/Notifications/Toast";
import { Id, toast } from "react-toastify";
import { SignedTransaction } from "@nautilus-js/eip12-types";
import { walletLocalStorage } from "@/components/wallet/ConnectWallet";
import {
  MOutputInfo,
  OutputInfo,
  RegisterType,
} from "@/blockchain/ergo/explorerApi";
import { ErgoTransactionOutput, Registers } from "@/types/nodeApi";
import { getUnConfirmedOrConfirmedTx } from "@/blockchain/ergo/apiHelper";

export const isErgoDappWalletConnected = async () => {
  if ((window as any).ergoConnector) {
    if ((window as any).ergoConnector.nautilus) {
      return (await (
        window as any
      ).ergoConnector.nautilus.isConnected()) as boolean;
    }
  }
  return false;
};

export const checkWalletConnection = async (
  walletConfig: walletLocalStorage | undefined
) => {
  return walletConfig
    ? walletConfig.walletName === "ergopay"
      ? true
      : await isErgoDappWalletConnected()
    : await isErgoDappWalletConnected();
};

export const getWalletConnection = async () => {
  if ((window as any).ergoConnector) {
    if ((window as any).ergoConnector.nautilus) {
      // check if Nautilus Wallet is available
      return await (window as any).ergoConnector.nautilus.connect();
    } else {
      return false;
    }
  }
  toast.warn("Click me to install Nautilus Ergo Wallet", installNautilus);
  return false;
};

export const getWalletConn = async () => {
  const walletConnection = await getWalletConnection();

  if (!walletConnection) {
    toast.dismiss();
    toast.warn("Please connect wallet", noti_option_close("try-again"));
    return false;
  }
  return true;
};

export const signAndSubmitTx = async (
  unsignedTransaction: any,
  ergo: any,
  txBuilding_noti: Id,
  isMainnet: boolean
) => {
  let signedTransaction: SignedTransaction;

  try {
    signedTransaction = await ergo!.sign_tx(unsignedTransaction);

    toast.update(txBuilding_noti, {
      render: "Transaction signed successfully",
      type: "success",
      isLoading: false,
      autoClose: false,
    });
  } catch (error) {
    console.log(error);
    //@ts-ignore
    if ("code" in error) {
      toast.dismiss();
      toast.warn("Transaction canceled by user", noti_option_close("try-again"));
      return;
    }
    throw error;
  }

  let hash: string;
  try {
    hash = await ergo!.submit_tx(signedTransaction);
    console.log("tx hash:", hash);
  } catch (error) {
    console.log("Error submitting transaction:", error);
    toast.dismiss();
    toast.error(
      "Failed to broadcast transaction. Please try again.",
      noti_option_close("broadcast-failed")
    );
    return;
  }

  // Verify the transaction was actually broadcast by checking if it exists
  // This prevents showing success when the transaction fails (e.g., double-spending)
  toast.update(txBuilding_noti, {
    render: "Verifying transaction broadcast...",
    type: "info",
    isLoading: true,
    autoClose: false,
  });

  const maxAttempts = 5; // Check for up to 15 seconds (5 attempts * 3 seconds)
  let attempts = 0;
  let transactionFound = false;

  while (attempts < maxAttempts && !transactionFound) {
    await new Promise((resolve) => setTimeout(resolve, 3000)); // Wait 3 seconds between checks
    
    try {
      const response = await getUnConfirmedOrConfirmedTx(hash, isMainnet);
      if (response && Object.keys(response).length !== 0) {
        transactionFound = true;
      }
    } catch (error) {
      console.log("Error checking transaction:", error);
    }
    
    attempts++;
  }

  toast.dismiss();
  
  if (transactionFound) {
    txSubmmited(hash, isMainnet);
  } else {
    toast.error(
      "Transaction broadcast failed. The transaction may have been rejected (e.g., double-spending).",
      noti_option_close("broadcast-verification-failed")
    );
  }
};

export function outputInfoToErgoTransactionOutput(
  output: OutputInfo | MOutputInfo
): ErgoTransactionOutput {
  return {
    boxId: output.boxId,
    value: output.value,
    ergoTree: output.ergoTree,
    creationHeight: output.creationHeight,
    assets: output.assets!.map((token) => ({
      tokenId: token.tokenId,
      amount: token.amount,
    })),
    additionalRegisters: (
      Object.keys(output.additionalRegisters) as RegisterType[]
    ).reduce(
      (
        obj: Partial<Record<RegisterType, string>>,
        key: RegisterType
      ): Registers => {
        if (output.additionalRegisters[key]) {
          obj[key] = output.additionalRegisters[key]?.serializedValue;
        }
        return obj;
      },
      {} as Partial<Record<RegisterType, string>>
    ),
    transactionId: output.transactionId,
    index: output.index,
    spentTransactionId: output.spentTransactionId,
  };
}

export const removeBackslashes = (input: string) => {
  try {
    const jsonObject = JSON.parse(input);
    return JSON.stringify(jsonObject, null, 2); // The '2' here pretty-prints the output with an indentation of 2 spaces
  } catch (error) {
    console.error("Error parsing the input string:", error);
    return "";
  }
};

export const nanoErgsToErgs = (nanoErgs: number) => {
  return nanoErgs / Math.pow(10, 9);
}

export const ergsToNanoErgs = (ergs: number) => {
  return ergs * Math.pow(10,9);
}

export const UIFriendlyValue = (input: number, divisor?: number) => {
  return (input / Math.pow(10, divisor ?? 9));
}


export const APIFriendlyValue = (input: number, divisor?: number) => {
  return input * Math.pow(10, divisor ?? 9);
}
