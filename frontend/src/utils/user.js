// First letter of the logged-in user's name (or email), e.g. diya@gmail.com -> D
export function getUserInitial() {
  try {
    const user = JSON.parse(sessionStorage.getItem("connectlyUser"));
    const source = (user?.name || user?.email || "").trim();
    return source ? source.charAt(0).toUpperCase() : "U";
  } catch {
    return "U";
  }
}