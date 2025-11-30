let searchQuery = "";

let subscribers: Array<() => void> = [];

export const searchStore = {
  getSearchQuey: () => {
    return searchQuery;
  },

  changeSearchQuery: (newQuery: string) => {
    searchQuery = newQuery;
    subscribers.forEach((listener) => listener());
  },

  subscriber: (listener = () => {}) => {
    subscribers.push(listener);
    return () => {
      subscribers = subscribers.filter((l) => l !== listener);
    };
  },
};
