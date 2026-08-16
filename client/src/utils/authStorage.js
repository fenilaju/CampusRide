const STORAGE_KEY = "campusride_auth";

export const saveAuth = (data) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
};

export const getAuth = () => {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : null;
};

export const clearAuth = () => {
  localStorage.removeItem(STORAGE_KEY);
};