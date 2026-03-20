import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useContext, useEffect, useState } from "react";

const AppContext = createContext(null);
const SESSION_STORAGE_KEY = "@btslide9/auth-session";
const ACCOUNTS_STORAGE_KEY = "@btslide9/accounts";

const DEFAULT_ROLE = "Mobile developer";
const DEFAULT_BIO = "";

const capitalizeWord = (value) => {
  if (!value) {
    return "";
  }

  return value.charAt(0).toUpperCase() + value.slice(1);
};

const buildNameFromEmail = (email) => {
  const username = (email || "").split("@")[0];
  const words = username
    .split(/[._-]+/)
    .map((part) => capitalizeWord(part.trim()))
    .filter(Boolean);

  if (words.length === 0) {
    return "Explorer User";
  }

  return words.join(" ");
};

const normalizeEmail = (email) => email.trim().toLowerCase();

const toSessionUser = (account) => ({
  avatar: account.avatar,
  bio: account.bio,
  email: account.email,
  fullName: account.fullName,
  role: account.role,
});

const createAccount = ({ bio = DEFAULT_BIO, email, fullName, password, role }) => {
  const normalizedEmail = normalizeEmail(email);

  return {
    avatar: `https://i.pravatar.cc/300?u=${encodeURIComponent(normalizedEmail)}`,
    bio: bio?.trim() || DEFAULT_BIO,
    email: normalizedEmail,
    fullName: fullName?.trim() || buildNameFromEmail(normalizedEmail),
    password,
    role: role?.trim() || DEFAULT_ROLE,
  };
};

export function AppProvider({ children }) {
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState(null);

  useEffect(() => {
    let isMounted = true;

    const restoreSession = async () => {
      try {
        const session = await AsyncStorage.getItem(SESSION_STORAGE_KEY);

        if (!session || !isMounted) {
          return;
        }

        const parsedSession = JSON.parse(session);

        if (parsedSession?.user) {
          setUser(parsedSession.user);
        }
      } catch (error) {
        console.warn("Unable to restore saved session.", error);
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    restoreSession();

    return () => {
      isMounted = false;
    };
  }, []);

  const readStoredAccounts = async () => {
    const storedAccounts = await AsyncStorage.getItem(ACCOUNTS_STORAGE_KEY);

    if (!storedAccounts) {
      return [];
    }

    const parsedAccounts = JSON.parse(storedAccounts);

    if (!Array.isArray(parsedAccounts)) {
      return [];
    }

    return parsedAccounts;
  };

  const persistAccounts = async (accounts) => {
    await AsyncStorage.setItem(
      ACCOUNTS_STORAGE_KEY,
      JSON.stringify(accounts)
    );
  };

  const persistUser = async (nextUser) => {
    if (nextUser) {
      await AsyncStorage.setItem(
        SESSION_STORAGE_KEY,
        JSON.stringify({ user: nextUser })
      );
      return;
    }

    await AsyncStorage.removeItem(SESSION_STORAGE_KEY);
  };

  const signIn = async ({ email, password }) => {
    const normalizedEmail = normalizeEmail(email);
    const accounts = await readStoredAccounts();
    const matchedAccount = accounts.find(
      (account) => account.email === normalizedEmail
    );

    if (!matchedAccount) {
      throw new Error("Email chưa được đăng ký. Hãy tạo tài khoản trước.");
    }

    if (matchedAccount.password !== password) {
      throw new Error("Mật khẩu chưa đúng.");
    }

    const nextUser = toSessionUser(matchedAccount);
    await persistUser(nextUser);
    setUser(nextUser);
    return nextUser;
  };

  const signUp = async ({ fullName, email, password }) => {
    const normalizedEmail = normalizeEmail(email);
    const accounts = await readStoredAccounts();
    const hasExistingAccount = accounts.some(
      (account) => account.email === normalizedEmail
    );

    if (hasExistingAccount) {
      throw new Error("Email này đã tồn tại.");
    }

    const newAccount = createAccount({
      email: normalizedEmail,
      fullName,
      password,
    });
    const nextAccounts = [...accounts, newAccount];
    const nextUser = toSessionUser(newAccount);

    await persistAccounts(nextAccounts);
    await persistUser(nextUser);
    setUser(nextUser);
    return nextUser;
  };

  const updateProfile = async (updates) => {
    const accounts = await readStoredAccounts();
    const currentEmail = user?.email;
    const normalizedEmail = normalizeEmail(updates.email || currentEmail || "");
    const currentAccountIndex = accounts.findIndex(
      (account) => account.email === currentEmail
    );
    const duplicatedEmailIndex = accounts.findIndex(
      (account) => account.email === normalizedEmail
    );

    if (
      duplicatedEmailIndex !== -1 &&
      duplicatedEmailIndex !== currentAccountIndex
    ) {
      throw new Error("Email này đang được dùng bởi tài khoản khác.");
    }

    const fallbackAccount =
      currentAccountIndex !== -1
        ? accounts[currentAccountIndex]
        : createAccount({
            email: normalizedEmail || "explorer@example.com",
            fullName: updates.fullName,
            password: "123456",
            role: updates.role,
            bio: updates.bio,
          });

    const updatedAccount = {
      ...fallbackAccount,
      avatar:
        fallbackAccount.avatar ||
        `https://i.pravatar.cc/300?u=${encodeURIComponent(normalizedEmail)}`,
      bio: typeof updates.bio === "string" ? updates.bio.trim() : fallbackAccount.bio,
      email: normalizedEmail,
      fullName: updates.fullName?.trim() || fallbackAccount.fullName,
      role: updates.role?.trim() || fallbackAccount.role,
    };

    const nextAccounts =
      currentAccountIndex === -1
        ? [...accounts, updatedAccount]
        : accounts.map((account, index) =>
            index === currentAccountIndex ? updatedAccount : account
          );
    const nextUser = toSessionUser(updatedAccount);

    await persistAccounts(nextAccounts);
    await persistUser(nextUser);
    setUser(nextUser);
    return nextUser;
  };

  const signOut = async () => {
    await persistUser(null);
    setUser(null);
  };

  return (
    <AppContext.Provider
      value={{
        isLoading,
        isLoggedIn: Boolean(user),
        signIn,
        signOut,
        signUp,
        updateProfile,
        user,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);

  if (!context) {
    throw new Error("useAppContext must be used inside AppProvider");
  }

  return context;
}
