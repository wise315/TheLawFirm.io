import { createContext, useContext } from "react";

export const RouterContext = createContext({
  page: "home",
  navigate: () => {},
});
export const useRouter = () => useContext(RouterContext);
