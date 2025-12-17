import { tokenStore } from "./tokenService";

function parseJwt(token: string) {
  try {
    return JSON.parse(atob(token.split(".")[1]));
  } catch {
    return null;
  }
}

export function isLoggedIn() {
  const token = tokenStore.get();
  if (!token) return false;

  const decoded = parseJwt(token);
  if (!decoded?.exp) return false;

  return decoded.exp * 1000 > Date.now();
}

export function logout() {
  tokenStore.clear();
}

export function getNameFromToken() {
  const token = tokenStore.get();
  if (!token) return false;
  const decoded = parseJwt(token);

  return decoded?.Name ?? "User";
}
