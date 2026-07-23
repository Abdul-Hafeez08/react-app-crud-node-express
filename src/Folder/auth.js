const TOKEN_KEY = "token";

export function saveToken(token) {
  if (typeof token === "string" && token.trim()) {
    localStorage.setItem(TOKEN_KEY, token);
    return true;
  }

  return false;
}

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function removeToken() {
  localStorage.removeItem(TOKEN_KEY);
}
