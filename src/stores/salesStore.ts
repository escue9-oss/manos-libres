import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Sale, ProductKey } from '../types';
import { supabase } from '../lib/supabase';

interface SalesState {
  cart: Record<ProductKey, number>;
  history: Sale[];
  prices: Record<ProductKey, number>;
  addToCart: (product: ProductKey) => void;
  clearCart: () => void;
  confirmSale: () => Promise<void>;
  updatePrice: (product: ProductKey, price: number) => Promise<void>;
}

const salesStore = create<SalesState>()(
  persist(
    (set) => ({
      cart: { empanada: 0, pizza: 0, bondiola: 0 },
      history: [],
      prices: { empanada: 850, pizza: 2200, bondiola: 3500 },
      addToCart: (product) => {
        set((state) => ({
          cart: { ...state.cart, [product]: state.cart[product] + 1 },
        }));
        navigator.vibrate?.(30);
      },
      clearCart: () => set({ cart: { empanada: 0, pizza: 0, bondiola: 0 } }),
      confirmSale: async () => {
        const { cart, prices, history } = salesStore.getState();
        const total = Object.entries(cart).reduce(
          (sum, [prod, qty]) => sum + (qty as number) * prices[prod as ProductKey],
          0
        );
        const now = new Date();
        const sale: Sale = {
          id: Date.now(),
          items: { ...cart },
          total,
          time: now.toTimeString().slice(0, 5),
          date: now.toLocaleDateString('es-ES'),
          dayKey: now.toISOString().slice(0, 10),
        };

        // Insert into Supabase
        const { error } = await supabase.from('sales').insert({
          day_key: sale.dayKey,
          empanadas: cart.empanada,
          pizzas: cart.pizza,
          bondiolas: cart.bondiola,
          total: total,
        });

        if (error) {
          console.error('Error saving sale:', error);
          // Fallback to local
        }

        set({ history: [sale, ...history], cart: { empanada: 0, pizza: 0, bondiola: 0 } });
      },
      updatePrice: async (product, price) => {
        set((state) => ({
          prices: { ...state.prices, [product]: price },
        }));

        // Update Supabase
        const { error } = await supabase.from('prices').upsert({ product, price });
        if (error) console.error('Error updating price:', error);
      },
    }),
    { name: 'sales-store' }
  )
);

export const useSalesStore = salesStore;