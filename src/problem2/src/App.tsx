import { usePrices } from "./hooks/usePrices";
import { SwapForm } from "./components/SwapForm";
import { Loader2 } from "lucide-react";

/**
 * Main App Component
 * Serves as the layout container and handles the high-level state of market prices
 */
function App() {
  const { prices, loading, error } = usePrices();

  return (
    <main className="min-h-screen w-full flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Visual background decorations (Blurry circles) */}
      <div className="absolute top-1/4 -left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[128px]" />
      <div className="absolute bottom-1/4 -right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-[128px]" />

      <header className="mb-8 text-center animate-in fade-in slide-in-from-top-4 duration-1000">
        <h1 className="text-4xl font-black tracking-tight mb-2">99Swap</h1>
        <p className="text-zinc-500 font-medium">
          Fast, secure and elegant asset swapping.
        </p>
      </header>

      {/* Conditionally render Loading, Error, or the SwapForm */}
      {loading ? (
        <div className="flex flex-col items-center gap-4 text-zinc-400">
          <Loader2 className="animate-spin w-8 h-8 text-primary" />
          <p className="animate-pulse">Fetching latest market prices...</p>
        </div>
      ) : error ? (
        <div className="glass p-6 rounded-3xl border-red-500/50 text-red-400 flex flex-col items-center gap-2">
          <p>Failed to load market data: {error}</p>
          <button
            onClick={() => window.location.reload()}
            className="text-sm underline"
          >
            Retry
          </button>
        </div>
      ) : (
        <SwapForm prices={prices} />
      )}

      <footer className="mt-12 text-zinc-600 text-xs font-medium">
        Powered by Switcheo Token API
      </footer>
    </main>
  );
}

export default App;
