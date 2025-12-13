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


const waitForWalletExtension = async (maxWaitMs: number = 3000): Promise<boolean> => {
  const startTime = Date.now();
  const pollInterval = 100; // Check every 100ms

  while (Date.now() - startTime < maxWaitMs) {
    if ((window as any).ergoConnector?.nautilus) {
      return true;
    }
    // Wait before next check
    await new Promise(resolve => setTimeout(resolve, pollInterval));
  }
  
  return false;
};

export const getWalletConnection = async () => {
  // First, wait for the wallet extension to load (if it's installed)
  const walletAvailable = await waitForWalletExtension();
  
  if (!walletAvailable) {
    // After waiting, if still not available, wallet is not installed
    toast.warn("Click me to install Nautilus Ergo Wallet", installNautilus);
    return false;
  }

  // Wallet extension is available, try to connect
  if ((window as any).ergoConnector?.nautilus) {
    try {
      return await (window as any).ergoConnector.nautilus.connect();
    } catch (error) {
      console.error("Failed to connect to Nautilus wallet:", error);
      return false;
    }
  }
  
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

  // Add error handling for transaction broadcasting
  try {
    const hash = await ergo!.submit_tx(signedTransaction);
    console.log("tx hash:", hash);
    toast.dismiss();
    txSubmmited(hash, isMainnet);
  } catch (error) {
    console.error("Transaction broadcasting failed:", error);
    toast.dismiss();
    
    // Extract error message if available
    let errorMessage = "Transaction broadcasting failed";
    if (error instanceof Error) {
      errorMessage = error.message || errorMessage;
    } else if (typeof error === "string") {
      errorMessage = error;
    } else if (error && typeof error === "object" && "message" in error) {
      //@ts-ignore
      errorMessage = error.message;
    }
    
    toast.error(
      `Transaction failed: ${errorMessage}`,
      noti_option_close("try-again")
    );
    throw error;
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
