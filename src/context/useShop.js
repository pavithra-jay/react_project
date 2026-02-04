

import { useContext } from "react";
import { ShopContext } from "./ShopContext.jsx"; // MUST MATCH FILE

export const useShop = () => {
  return useContext(ShopContext);
};
