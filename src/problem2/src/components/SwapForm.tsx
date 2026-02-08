import { useState, useMemo, ChangeEvent, FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowDownUp, Check, ChevronDown, Loader2 } from "lucide-react";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { TokenPrice } from "../hooks/usePrices";

/**
 * Utility function to merge tailwind classes safely
 * @param inputs - Variadic list of class names or conditional class objects
 * @returns Concatenated and merged class string
 */
function cn(...inputs: any[]) {
  return twMerge(clsx(inputs));
}

const TOKEN_ICON_BASE =
  "https://raw.githubusercontent.com/Switcheo/token-icons/main/tokens";

interface TokenIconProps {
  symbol: string;
  className?: string;
}

/**
 * Component to display token icons with a fallback to a random avatar if the icon fails to load
 */
const TokenIcon = ({ symbol, className }: TokenIconProps) => (
  <img
    src={`${TOKEN_ICON_BASE}/${symbol}.svg`}
    alt={symbol}
    className={cn("w-6 h-6 rounded-full bg-zinc-800", className)}
    onError={(e: any) => {
      e.target.src = `https://ui-avatars.com/api/?name=${symbol}&background=random`;
    }}
  />
);

interface SwapFormProps {
  prices: TokenPrice[];
}

/**
 * Main Currency Swap Form component
 * Handles the logic for amount calculation, token selection, and simulation of the swap process
 */
export const SwapForm = ({ prices }: SwapFormProps) => {
  const [fromToken, setFromToken] = useState<string>(
    prices[0]?.currency || "ETH",
  );
  const [toToken, setToToken] = useState<string>(prices[1]?.currency || "USDC");
  const [fromAmount, setFromAmount] = useState<string>("");
  const [amountError, setAmountError] = useState<string>("");
  const [isSwapping, setIsSwapping] = useState<boolean>(false);
  const [showFromSelect, setShowFromSelect] = useState<boolean>(false);
  const [showToSelect, setShowToSelect] = useState<boolean>(false);
  const [success, setSuccess] = useState<boolean>(false);

  // Memoized prices for the selected tokens to avoid unnecessary recalculations
  const priceFrom = useMemo(
    () => prices.find((p) => p.currency === fromToken)?.price || 0,
    [prices, fromToken],
  );
  const priceTo = useMemo(
    () => prices.find((p) => p.currency === toToken)?.price || 0,
    [prices, toToken],
  );

  /**
   * Automatically calculates the receiving amount based on the exchange rate
   */
  const toAmount = useMemo(() => {
    if (!fromAmount || parseFloat(fromAmount) < 0 || !priceFrom || !priceTo)
      return "";
    const amount = (parseFloat(fromAmount) * priceFrom) / priceTo;
    return amount.toFixed(6);
  }, [fromAmount, priceFrom, priceTo]);

  /**
   * Validates the input amount
   */
  const validateAmount = (value: string) => {
    if (!value) {
      setAmountError("");
      return;
    }

    const numValue = parseFloat(value);
    if (isNaN(numValue)) {
      setAmountError("Please enter a valid number");
    } else if (numValue < 0) {
      setAmountError("Amount cannot be negative");
    } else if (numValue === 0) {
      setAmountError("Amount must be greater than zero");
    } else {
      setAmountError("");
    }
  };

  /**
   * Handles amount change with validation
   */
  const handleAmountChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setFromAmount(value);
    validateAmount(value);
  };

  /**
   * Switches the "From" and "To" tokens and updates current amounts accordingly
   */
  const handleSwapTokens = () => {
    setFromToken(toToken);
    setToToken(fromToken);
    setFromAmount(toAmount);
  };

  /**
   * Handles the form submission and simulates a network request delay
   * @param e - Form event
   */
  const handleConfirmSwap = async (e: FormEvent) => {
    e.preventDefault();
    if (!fromAmount || parseFloat(fromAmount) <= 0) return;

    setIsSwapping(true);
    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setIsSwapping(false);
    setSuccess(true);

    // Reset success state after a few seconds
    setTimeout(() => setSuccess(false), 3000);
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass p-6 rounded-3xl shadow-2xl space-y-4"
      >
        <div className="flex justify-between items-center mb-2">
          <h2 className="text-xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Swap Assets
          </h2>
          <div className="text-xs text-zinc-400 bg-zinc-800/50 px-2 py-1 rounded-full border border-zinc-700">
            Est. Price: 1 {fromToken} ≈{" "}
            {priceFrom && priceTo ? (priceFrom / priceTo).toFixed(4) : 0}{" "}
            {toToken}
          </div>
        </div>

        <form onSubmit={handleConfirmSwap} className="space-y-2">
          {/* FROM SECTION (Input asset) */}
          <div className="glass-input p-4 rounded-2xl relative">
            <label className="text-xs text-zinc-400 mb-1 block">Pay</label>
            <div className="flex items-center justify-between gap-4">
              <input
                type="number"
                value={fromAmount}
                onChange={handleAmountChange}
                placeholder="0.00"
                className={cn(
                  "bg-transparent text-2xl font-medium w-full outline-none",
                  amountError && "text-red-400",
                )}
                required
              />
              <button
                type="button"
                onClick={() => setShowFromSelect(true)}
                className="flex items-center gap-2 bg-zinc-800 hover:bg-zinc-700 px-3 py-2 rounded-xl transition-colors border border-zinc-700"
              >
                <TokenIcon symbol={fromToken} />
                <span className="font-bold">{fromToken}</span>
                <ChevronDown size={16} className="text-zinc-500" />
              </button>
            </div>
            {amountError && (
              <motion.p
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-xs text-red-400 mt-2 font-medium"
              >
                {amountError}
              </motion.p>
            )}
          </div>

          {/* SWAP ICON BUTTON */}
          <div className="relative h-2 flex justify-center items-center z-10">
            <button
              type="button"
              onClick={handleSwapTokens}
              className="absolute bg-zinc-900 border border-zinc-700 p-2 rounded-xl hover:scale-110 transition-transform shadow-lg group"
            >
              <ArrowDownUp
                size={18}
                className="group-hover:text-primary transition-colors"
              />
            </button>
          </div>

          {/* TO SECTION (Result asset) */}
          <div className="glass-input p-4 rounded-2xl">
            <label className="text-xs text-zinc-400 mb-1 block">Receive</label>
            <div className="flex items-center justify-between gap-4">
              <input
                type="text"
                value={toAmount}
                readOnly
                placeholder="0.00"
                className="bg-transparent text-2xl font-medium w-full outline-none text-zinc-400"
              />
              <button
                type="button"
                onClick={() => setShowToSelect(true)}
                className="flex items-center gap-2 bg-zinc-800 hover:bg-zinc-700 px-3 py-2 rounded-xl transition-colors border border-zinc-700"
              >
                <TokenIcon symbol={toToken} />
                <span className="font-bold">{toToken}</span>
                <ChevronDown size={16} className="text-zinc-500" />
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={isSwapping || !fromAmount || !!amountError}
            className={cn(
              "w-full py-4 mt-4 rounded-2xl font-bold text-lg transition-all transform active:scale-[0.98] relative overflow-hidden",
              success
                ? "bg-accent text-zinc-900"
                : "bg-primary hover:shadow-[0_0_20px_rgba(59,130,246,0.4)]",
              (isSwapping || !fromAmount || !!amountError) &&
                "opacity-50 cursor-not-allowed",
            )}
          >
            {isSwapping ? (
              <Loader2 className="animate-spin mx-auto" />
            ) : success ? (
              <span className="flex items-center justify-center gap-2">
                <Check size={20} /> Swapped Successfully
              </span>
            ) : (
              "Confirm Swap"
            )}
          </button>
        </form>
      </motion.div>

      {/* TOKEN SELECTOR MODALS */}
      <TokenSelector
        isOpen={showFromSelect}
        onClose={() => setShowFromSelect(false)}
        tokens={prices}
        onSelect={setFromToken}
        selected={fromToken}
      />
      <TokenSelector
        isOpen={showToSelect}
        onClose={() => setShowToSelect(false)}
        tokens={prices}
        onSelect={setToToken}
        selected={toToken}
      />
    </div>
  );
};

interface TokenSelectorProps {
  isOpen: boolean;
  onClose: () => void;
  tokens: TokenPrice[];
  onSelect: (currency: string) => void;
  selected: string;
}

/**
 * Modal component for selecting tokens from a list
 */
const TokenSelector = ({
  isOpen,
  onClose,
  tokens,
  onSelect,
  selected,
}: TokenSelectorProps) => (
  <AnimatePresence>
    {isOpen && (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        />
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="glass w-full max-w-sm rounded-[2rem] overflow-hidden relative z-10"
        >
          <div className="p-4 border-b border-zinc-800">
            <h3 className="text-lg font-bold">Select a Token</h3>
          </div>
          <div className="max-h-[60vh] overflow-y-auto p-2 scrollbar-hide">
            {tokens.map((token) => (
              <button
                key={`${token.currency}-${token.date}`}
                onClick={() => {
                  onSelect(token.currency);
                  onClose();
                }}
                className={cn(
                  "w-full flex items-center justify-between p-3 rounded-2xl transition-colors hover:bg-zinc-800/50 group",
                  selected === token.currency && "bg-zinc-800",
                )}
              >
                <div className="flex items-center gap-3">
                  <TokenIcon symbol={token.currency} />
                  <div className="text-left">
                    <div className="font-bold">{token.currency}</div>
                    <div className="text-xs text-zinc-500">
                      ${token.price.toFixed(4)}
                    </div>
                  </div>
                </div>
                {selected === token.currency && (
                  <Check size={18} className="text-primary" />
                )}
              </button>
            ))}
          </div>
        </motion.div>
      </div>
    )}
  </AnimatePresence>
);
