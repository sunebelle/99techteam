import { useState, useEffect } from "react";
import axios from "axios";

/**
 * Token price data structure from the API
 */
export interface TokenPrice {
  currency: string;
  date: string;
  price: number;
}

/**
 * Custom hook to fetch and manage token prices
 * @returns {Object} An object containing prices, loading state, and any error message
 */
export const usePrices = () => {
  const [prices, setPrices] = useState<TokenPrice[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    /**
     * Internal async function to handle API calls and data processing
     */
    const fetchPrices = async () => {
      try {
        const response = await axios.get<TokenPrice[]>(
          "https://interview.switcheo.com/prices.json",
        );

        /**
         * The API might return multiple prices for the same token with different dates.
         * We reduce the array to keep only the most recent price for each currency.
         */
        const latestPrices = response.data.reduce(
          (acc: TokenPrice[], current: TokenPrice) => {
            const existing = acc.find(
              (item) => item.currency === current.currency,
            );

            if (!existing || new Date(current.date) > new Date(existing.date)) {
              if (existing) {
                const index = acc.indexOf(existing);
                acc[index] = current;
              } else {
                acc.push(current);
              }
            }
            return acc;
          },
          [],
        );

        setPrices(latestPrices);
        setLoading(false);
      } catch (err: any) {
        setError(
          err.message || "An unexpected error occurred while fetching prices",
        );
        setLoading(false);
      }
    };

    fetchPrices();
  }, []);

  return { prices, loading, error };
};
