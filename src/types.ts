export interface ProductItem {
  id: string; title: string; price: number; compareAtPrice?: number; image: string;
  category: string; stock: number; variants?: string[]; description: string;
}
export interface StoreThemeProps {
  store: { name: string; slug: string; bio: string; logoUrl: string; primaryColor: string; accentColor: string };
  products: ProductItem[]; categories: string[];
  onAddToCart: (product: ProductItem, variant?: string) => void;
  onCheckout: () => void;
}
export interface CartLine { product: ProductItem; quantity: number; variant?: string }