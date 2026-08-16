export interface CartItem {
  id: number;
  name: string;
  image: string;
  price: number;
  weight: string;
  quantity: number;
}

export interface RecentCtx {
  ids: number[];
  track: (id: number) => void;
  clear: () => void;
}

export interface ToastCtx {
  notify: (message: string) => void;
}

export interface UIState {
  searchOpen: boolean;
  setSearchOpen: (v: boolean) => void;
  mobileNavOpen: boolean;
  setMobileNavOpen: (v: boolean) => void;
}

export interface WishlistCtx {
  ids: number[];
  toggle: (id: number) => void;
  has: (id: number) => boolean;
  remove: (id: number) => void;
  clear: () => void;
  count: number;
}
