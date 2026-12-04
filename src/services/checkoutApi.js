const defaultApiBaseUrl = import.meta.env.DEV
  ? "http://localhost:5000/api"
  : "/api";

export const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || defaultApiBaseUrl
).replace(/\/+$/, "");

const request = async (path, { body, headers, ...options } = {}) => {
  const requestHeaders = new Headers(headers);
  if (body !== undefined) requestHeaders.set("Content-Type", "application/json");

  let response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      ...options,
      headers: requestHeaders,
      credentials: "include",
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  } catch (error) {
    if (error.name === "AbortError") throw error;
    throw new Error(
      `Cannot reach the checkout API at ${API_BASE_URL}. Start the backend on port 5000 and allow this page's origin in CORS_ORIGINS.`
    );
  }
  const responseText = response.status === 204 ? "" : await response.text();
  let data = null;

  if (responseText) {
    try {
      data = JSON.parse(responseText);
    } catch {
      throw new Error("The checkout service returned an invalid response.");
    }
  }

  if (!response.ok) {
    const error = new Error(data?.error || "The checkout request failed.");
    error.status = response.status;
    throw error;
  }

  return data;
};

export const getCheckoutData = () =>
  Promise.all([
    request("/products?limit=50&sort=name_asc"),
    request("/payments/configuration"),
  ]).then(([catalogResponse, configuration]) => ({
    products: catalogResponse.products,
    configuration,
  }));

export const getCurrentUser = () => request("/auth/me");

export const signIn = (credentials) =>
  request("/auth/login", { method: "POST", body: credentials });

export const createAccount = (details) =>
  request("/auth/register", { method: "POST", body: details });

export const signOut = () => request("/auth/logout", { method: "POST" });

export const getOrderQuote = (items, couponCode, signal) =>
  request("/orders/quote", {
    method: "POST",
    body: { items, ...(couponCode ? { couponCode } : {}) },
    signal,
  });

export const createOrder = (order) =>
  request("/orders", { method: "POST", body: order });

export const verifyRazorpayPayment = (payment) =>
  request("/payments/razorpay/verify", {
    method: "POST",
    body: payment,
  });

export const cancelOrder = (orderNumber) =>
  request(`/orders/${encodeURIComponent(orderNumber)}/cancel`, {
    method: "POST",
  });
