import {
  installNautilus,
  noti_option_close,
  txSubmmited,
} from "@/components/shared/Notifications/Toast";
import { Id, toast } from "react-toastify";
import axios from "axios";
import { NODE_API_URL } from "../constants";
import {
  EIP12ErgoAPI,
  SignedTransaction,
  UnsignedTransaction,
} from "@nautilus-js/eip12-types";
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

const pendingInputMessage =
  "Another transaction is using this input. Wait for confirmation, then try again.";

async function isInputPending(boxId: string, isMainnet: boolean) {
  const node = NODE_API_URL(isMainnet);
  if (!node) return false;

  try {
    const { data } = await axios.get(
      `${node}/transactions/unconfirmed/inputs/byBoxId/${boxId}`,
      { timeout: 3000 }
    );
    return data?.boxId === boxId;
  } catch {
    // A missing input or unavailable node leaves validation to the wallet.
    return false;
  }
}

export const signAndSubmitTx = async (
  unsignedTransaction: UnsignedTransaction,
  ergo: EIP12ErgoAPI | undefined,
  txBuilding_noti: Id,
  isMainnet: boolean
) => {
  let signed: SignedTransaction | undefined;
  let submitTimer: number | undefined;
  try {
    if (!ergo) {
      toast.warn("Please connect wallet", noti_option_close("try-again"));
      return;
    }

    // The Gluon SDK places the shared reactor box first.
    const [reactor] = unsignedTransaction.inputs;
    if (reactor && (await isInputPending(reactor.boxId, isMainnet))) {
      toast.warn(pendingInputMessage, noti_option_close("pending-input"));
      return;
    }

    signed = await ergo.sign_tx(unsignedTransaction);
    const hash = await Promise.race([
      ergo.submit_tx(signed),
      new Promise<undefined>((resolve) => {
        submitTimer = window.setTimeout(resolve, 30_000);
      }),
    ]);
    if (!hash) throw new Error("Missing transaction ID");
    txSubmmited(hash, isMainnet);
  } catch (error) {
    const { code, info } = (error ?? {}) as { code?: number; info?: unknown };
    if (!signed && code === 2) {
      toast.warn(
        "Transaction canceled by user",
        noti_option_close("try-again")
      );
    } else if (
      typeof info === "string" &&
      info.includes("Double spending attempt")
    ) {
      toast.warn(pendingInputMessage, noti_option_close("pending-input"));
    } else {
      toast.error(
        signed
          ? "Submission not confirmed. Check your wallet before trying again."
          : "Could not sign transaction",
        noti_option_close("tx-error")
      );
    }
  } finally {
    window.clearTimeout(submitTimer);
    toast.dismiss(txBuilding_noti);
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
