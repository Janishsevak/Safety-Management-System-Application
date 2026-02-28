"use client";

import { createContext, useContext } from "react";

export interface User {
  employeeId: number;
  name: string;
  role: string;
}

type UserContextType = {
  user: User | null;        // logged-in user
  allusers: User[];         // all users list
};

const UserContext = createContext<UserContextType | null>(null);

export const useUser = () => {
  const ctx = useContext(UserContext);
  if (!ctx) {
    throw new Error("useUser must be used inside UserContext.Provider");
  }
  return ctx;
};

export default UserContext;
