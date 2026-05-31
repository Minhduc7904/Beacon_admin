const hasLocalStorage = () => typeof window !== 'undefined' && Boolean(window.localStorage);

export const localStorageHelper = {
  getItem: (key: string) => {
    if (!hasLocalStorage()) {
      return null;
    }

    return window.localStorage.getItem(key);
  },

  setItem: (key: string, value: string) => {
    if (!hasLocalStorage()) {
      return;
    }

    window.localStorage.setItem(key, value);
  },

  removeItem: (key: string) => {
    if (!hasLocalStorage()) {
      return;
    }

    window.localStorage.removeItem(key);
  },

  clearItems: (keys: string[]) => {
    keys.forEach((key) => localStorageHelper.removeItem(key));
  },
};
