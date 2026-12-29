
import { createContext, useContext } from 'react';

export const TabBarContext = createContext(
  (visible: boolean) => {}
);

export function useTabBarScroll() {
  return useContext(TabBarContext);
}
