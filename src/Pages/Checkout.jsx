import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import {
  cancelOrder,
  createAccount,
  createOrder,
  getCheckoutData,
  getCurrentUser,
  getOrderQuote,
  signIn,
  signOut,
  verifyRazorpayPayment,
} from "../services/checkoutApi";
import "./Checkout.css";

const RAZORPAY_SCRIPT_URL = "https://checkout.razorpay.com/v1/checkout.js";

const formatPrice = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);

const loadRazorpay = () => {
  if (window.Razorpay) return Promise.resolve();

  return new Promise((resolve, reject) => {
    const existingScript = document.querySelector(
      `script[src="${RAZORPAY_SCRIPT_URL}"]`
    );
    if (existingScript) {
      existingScript.addEventListener("load", resolve, { once: true });
      existingScript.addEventListener(
        "error",
        () => reject(new Error("Razorpay checkout could not be loaded.")),
        { once: true }
      );
      return;
    }

    const script = document.createElement("script");
    script.src = RAZORPAY_SCRIPT_URL;
    script.async = true;
    script.onload = resolve;
    script.onerror = () =>
      reject(new Error("Razorpay checkout could not be loaded."));
    document.body.appendChild(script);
  });
};

const resolveCatalogProduct = (cartItem, catalog) => {
  const id = String(cartItem.id);
  const byIdOrSlug = catalog.find(
    (product) => product.id === id || product.slug === id
  );
  if (byIdOrSlug) return byIdOrSlug;

  const identity = `${cartItem.slug || ""} ${id} ${cartItem.name || ""}`.toLowerCase();
  const category = ["powder", "cubes", "syrup", "block"].find((value) =>
    identity.includes(value)
  );
  if (category) {
    return catalog.find(
      (product) =>
        product.slug.includes(category) ||
        product.name.toLowerCase().includes(category)
    );
  }

  const normalizedName = String(cartItem.name || "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ");
  return catalog.find(
    (product) => product.name.trim().toLowerCase().replace(/\s+/g, " ") === normalizedName
  );
};

const buildCheckoutRows = (cartItems, catalog) => {
  const rowsByProduct = new Map();

  for (const cartItem of cartItems) {
    const product = resolveCatalogProduct(cartItem, catalog);
    if (!product) {
      throw new Error(
        `${cartItem.name} is not available in the current store catalog. Remove it from your cart to continue.`
      );
    }

    const existingRow = rowsByProduct.get(product.id);
    if (existingRow) {
      existingRow.quantity += cartItem.quantity;
      existingRow.cartItems.push(cartItem);
      if (existingRow.quantity > 99) {
        throw new Error(`${product.name} quantity cannot exceed 99.`);
      }
    } else {
      rowsByProduct.set(product.id, {
        product,
        quantity: cartItem.quantity,
        cartItems: [cartItem],
      });
    }
  }

  return [...rowsByProduct.values()];
};

function CheckoutPage() {
  const { items, updateQuantity, removeItem, clearCart } = useCart();
  const [catalog, setCatalog] = useState(null);
  const [configuration, setConfiguration] = useState(null);
  const [serviceError, setServiceError] = useState("");
  const [user, setUser] = useState(null);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [authMode, setAuthMode] = useState("signin");
  const [authError, setAuthError] = useState("");
  const [authSuccess, setAuthSuccess] = useState("");
  const [authSubmitting, setAuthSubmitting] = useState(false);
  const [customer, setCustomer] = useState({
    name: "",
    email: "",
    phone: "",
    street: "",
    apartment: "",
    city: "",
    state: "",
    postalCode: "",
    notes: "",
  });
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [couponDraft, setCouponDraft] = useState("");
  const [couponCode, setCouponCode] = useState("");
  const [couponFeedback, setCouponFeedback] = useState("");
  const [quote, setQuote] = useState(null);
  const [quoteKey, setQuoteKey] = useState("");
  const [quoteError, setQuoteError] = useState(null);
  const [orderError, setOrderError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [orderConfirmation, setOrderConfirmation] = useState(null);
  const [pendingVerification, setPendingVerification] = useState(null);
  const [pendingCancellation, setPendingCancellation] = useState(null);
  const orderFormRef = useRef(null);
  const paymentFinalizedRef = useRef(false);

  const cartResolution = useMemo(() => {
    if (!catalog) return { rows: [], error: "" };

    try {
      return { rows: buildCheckoutRows(items, catalog), error: "" };
    } catch (error) {
      return { rows: [], error: error.message };
    }
  }, [catalog, items]);
  const cartRows = cartResolution.rows;
  const displayRows =
    catalog && !cartResolution.error
      ? cartRows
      : items.map((cartItem) => ({
          product: {
            id: String(cartItem.id),
            name: cartItem.name,
            price: cartItem.price,
            image: cartItem.image,
          },
          quantity: cartItem.quantity,
          cartItems: [cartItem],
        }));
  const quoteRequestKey = JSON.stringify({
    items: cartRows.map(({ product, quantity }) => ({
      productId: product.id,
      quantity,
    })),
    couponCode,
  });
  const quoteIsCurrent = Boolean(quote && quoteKey === quoteRequestKey);
  const activeQuoteError =
    cartResolution.error ||
    (quoteError?.key === quoteRequestKey ? quoteError.message : "");
  const quoteLoading = Boolean(
    catalog &&
      items.length > 0 &&
      !cartResolution.error &&
      !quoteIsCurrent &&
      !activeQuoteError
  );

  useEffect(() => {
    let active = true;

    getCheckoutData()
      .then(({ products, configuration: checkoutConfiguration }) => {
        if (!active) return;
        setCatalog(products);
        setConfiguration(checkoutConfiguration);
        setServiceError("");
      })
      .catch((error) => {
        if (active) {
          setServiceError(
            `${error.message} Checkout requires the store API and current catalog.`
          );
        }
      });

    getCurrentUser()
      .then(({ user: currentUser }) => {
        if (!active) return;
        setUser(currentUser);
        setCustomer((current) => ({
          ...current,
          name: current.name || currentUser.name || "",
          email: current.email || currentUser.email || "",
          phone: current.phone || currentUser.phone || "",
        }));
      })
      .catch((error) => {
        if (active && error.status !== 401) {
          setAuthError(error.message);
        }
      })
      .finally(() => {
        if (active) setCheckingAuth(false);
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!catalog || items.length === 0 || cartResolution.error) return undefined;

    const controller = new AbortController();

    getOrderQuote(
      cartRows.map(({ product, quantity }) => ({
        productId: product.id,
        quantity,
      })),
      couponCode,
      controller.signal
    )
      .then(({ quote: currentQuote }) => {
        if (controller.signal.aborted) return;
        setQuote(currentQuote);
        setQuoteKey(quoteRequestKey);
        setCouponFeedback(
          couponCode
            ? `Coupon ${couponCode} applied.`
            : ""
        );
      })
      .catch((error) => {
        if (controller.signal.aborted) return;
        setQuoteError({ key: quoteRequestKey, message: error.message });
        setQuoteKey("");
        if (couponCode) setCouponFeedback(error.message);
      });

    return () => controller.abort();
  }, [
    catalog,
    cartResolution.error,
    cartRows,
    items.length,
    couponCode,
    quoteRequestKey,
  ]);

  const localSubtotal = displayRows.reduce(
    (total, row) => total + row.product.price * row.quantity,
    0
  );
  const subtotal =
    catalog && !cartResolution.error && quoteIsCurrent
      ? quote.subtotal
      : localSubtotal;
  const shippingAmount = quoteIsCurrent
    ? quote.shippingAmount
    : configuration
      ? subtotal >= configuration.freeShippingThreshold
        ? 0
        : configuration.shippingFee
      : null;
  const discountAmount = quoteIsCurrent ? quote.discountAmount : 0;
  const totalAmount =
    shippingAmount === null ? null : subtotal + shippingAmount - discountAmount;

  const updateCustomer = (event) => {
    const { name, value } = event.target;
    setCustomer((current) => ({ ...current, [name]: value }));
  };

  const handleAuthSubmit = async (event) => {
    event.preventDefault();
    setAuthError("");
    setAuthSuccess("");
    setAuthSubmitting(true);

    const formData = new FormData(event.currentTarget);
    const credentials = {
      email: String(formData.get("email")).trim(),
      password: String(formData.get("password")),
    };

    try {
      const response =
        authMode === "register"
          ? await createAccount({
              ...credentials,
              name: String(formData.get("name")).trim(),
              phone: String(formData.get("phone") || "").trim(),
            })
          : await signIn(credentials);
      setUser(response.user);
      setCustomer((current) => ({
        ...current,
        name: current.name || response.user.name || "",
        email: current.email || response.user.email || "",
        phone: current.phone || response.user.phone || "",
      }));
      setAuthError("");
      setAuthSuccess(
        authMode === "register"
          ? "Account created successfully."
          : "Signed in successfully."
      );
    } catch (error) {
      setAuthError(error.message);
    } finally {
      setAuthSubmitting(false);
    }
  };

  const retryPendingCancellation = async () => {
    if (!pendingCancellation) return;
    setSubmitting(true);
    try {
      await cancelOrder(pendingCancellation.order.orderNumber);
      setPendingCancellation(null);
      setOrderError(pendingCancellation.message);
    } catch (error) {
      setOrderError(
        `${pendingCancellation.message} The server could not confirm cancellation: ${error.message}`
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleSignOut = async () => {
    setAuthError("");
    setAuthSuccess("");
    try {
      await signOut();
      setUser(null);
      setAuthSuccess("You have signed out.");
    } catch (error) {
      setAuthError(error.message);
    }
  };

  const applyCoupon = () => {
    setCouponFeedback("");
    if (!configuration?.couponEnabled) {
      setCouponFeedback("No coupon codes are currently configured.");
      return;
    }

    const requestedCode = couponDraft.trim().toUpperCase();
    if (!requestedCode) {
      setCouponFeedback("Enter a coupon code.");
      return;
    }
    setCouponCode(requestedCode);
  };

  const removeCoupon = () => {
    setCouponCode("");
    setCouponDraft("");
    setCouponFeedback("");
  };

  const verifyPayment = async (attempt) => {
    setSubmitting(true);
    setOrderError("");
    try {
      const { order } = await verifyRazorpayPayment(attempt.payment);
      setOrderConfirmation(order);
      setPendingVerification(null);
      clearCart();
    } catch (error) {
      setOrderError(
        `Payment has not been confirmed by the server (${error.message}). Do not retry payment. Retry verification or contact support.`
      );
    } finally {
      setSubmitting(false);
    }
  };

  const cancelPendingPayment = async (order, message) => {
    if (paymentFinalizedRef.current) return;
    paymentFinalizedRef.current = true;
    setOrderError("");
    try {
      await cancelOrder(order.orderNumber);
      setPendingCancellation(null);
      setOrderError(message);
    } catch (error) {
      setPendingCancellation({ order, message });
      setOrderError(
        `${message} The server could not confirm cancellation: ${error.message}`
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleOrderSubmit = async (event) => {
    event.preventDefault();
    setOrderError("");

    if (pendingVerification || pendingCancellation) {
      setOrderError(
        "Resolve the pending payment verification or cancellation before placing another order."
      );
      return;
    }
    if (!user) {
      setOrderError("Sign in or create an account before placing an order.");
      return;
    }
    if (!quoteIsCurrent || !configuration) {
      setOrderError("Wait for the current catalog quote before placing your order.");
      return;
    }
    if (paymentMethod === "razorpay" && !configuration.razorpayEnabled) {
      setOrderError("Razorpay test mode is not configured on the store API.");
      return;
    }
    if (!orderFormRef.current?.reportValidity()) return;

    setSubmitting(true);
    const orderPayload = {
      items: cartRows.map(({ product, quantity }) => ({
        productId: product.id,
        quantity,
      })),
      shippingAddress: {
        recipient: customer.name.trim(),
        email: customer.email.trim(),
        phone: customer.phone.trim(),
        street: customer.street.trim(),
        apartment: customer.apartment.trim(),
        city: customer.city.trim(),
        state: customer.state.trim(),
        postalCode: customer.postalCode.trim(),
        country: "India",
      },
      notes: customer.notes.trim(),
      paymentMethod,
      ...(couponCode ? { couponCode } : {}),
    };

    let createdOrder;
    try {
      const response = await createOrder(orderPayload);
      createdOrder = response.order;

      if (paymentMethod === "cod") {
        setOrderConfirmation(createdOrder);
        clearCart();
        setSubmitting(false);
        return;
      }

      paymentFinalizedRef.current = false;
      if (!response.payment) {
        throw new Error("The server did not create a Razorpay test order.");
      }

      await loadRazorpay();
      if (!window.Razorpay) {
        throw new Error("Razorpay checkout did not initialize.");
      }

      const razorpay = new window.Razorpay({
        key: response.payment.keyId,
        amount: response.payment.amount,
        currency: response.payment.currency,
        name: "The Gur Company",
        description: `Order ${createdOrder.orderNumber}`,
        order_id: response.payment.gatewayOrderId,
        prefill: {
          name: customer.name,
          email: customer.email,
          contact: customer.phone,
        },
        theme: { color: "#a65b32" },
        handler: async (gatewayResponse) => {
          if (paymentFinalizedRef.current) return;
          paymentFinalizedRef.current = true;
          const attempt = {
            order: createdOrder,
            payment: {
              razorpayOrderId: gatewayResponse.razorpay_order_id,
              razorpayPaymentId: gatewayResponse.razorpay_payment_id,
              razorpaySignature: gatewayResponse.razorpay_signature,
            },
          };
          setPendingVerification(attempt);
          await verifyPayment(attempt);
        },
        modal: {
          ondismiss: () =>
            cancelPendingPayment(
              createdOrder,
              "Payment was cancelled. No payment was confirmed."
            ),
        },
      });

      razorpay.on("payment.failed", () =>
        cancelPendingPayment(
          createdOrder,
          "The test payment failed. No payment was confirmed."
        )
      );
      razorpay.open();
    } catch (error) {
      if (
        createdOrder &&
        paymentMethod === "razorpay" &&
        !paymentFinalizedRef.current
      ) {
        paymentFinalizedRef.current = true;
        try {
          await cancelOrder(createdOrder.orderNumber);
        } catch (cancelError) {
          setPendingCancellation({
            order: createdOrder,
            message: "The test checkout could not be opened.",
          });
          setOrderError(
            `${error.message} The pending order could not be cancelled: ${cancelError.message}`
          );
          setSubmitting(false);
          return;
        }
      }
      setOrderError(error.message);
      setSubmitting(false);
    }
  };

  if (orderConfirmation) {
    return (
      <main className="checkout-page">
        <section className="checkout-order-success" role="status">
          <span className="checkout-eyebrow">THE GUR COMPANY</span>
          <h1>Thank you for your order</h1>
          <p>
            Order <strong>{orderConfirmation.orderNumber}</strong> is confirmed.
          </p>
          <p>
            {orderConfirmation.paymentMethod === "cod"
              ? "Please pay in cash when your order is delivered."
              : "Your test-mode payment was verified by the server."}
          </p>
          <Link className="checkout-primary-link" to="/shop">
            Continue shopping
          </Link>
        </section>
      </main>
    );
  }

  if (items.length === 0) {
    return (
      <main className="checkout-page">
        <section className="checkout-empty">
          <span className="checkout-eyebrow">THE GUR COMPANY</span>
          <h1>Your cart is empty</h1>
          <p>Add your favourite jaggery products before checking out.</p>
          <Link className="checkout-primary-link" to="/shop">
            Explore the shop
          </Link>
        </section>
      </main>
    );
  }

  return (
    <main className="checkout-page">
      <header className="checkout-header">
        <span className="checkout-eyebrow">THE GUR COMPANY</span>
        <h1>Checkout</h1>
        <p>Share your delivery details to review your checkout.</p>
        <nav className="checkout-breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span aria-hidden="true">/</span>
          <Link to="/cart">Cart</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Checkout</span>
        </nav>
      </header>

      <div className="checkout-layout">
        <div className="checkout-form">
          {serviceError && (
            <p className="checkout-error" role="alert">
              {serviceError}
            </p>
          )}

          <section className="checkout-card checkout-account">
            <div className="checkout-section-heading">
              <span>00</span>
              <div>
                <h2 id="checkout-account-heading">Customer account</h2>
                <p>Sign in securely to place and manage your order.</p>
              </div>
            </div>

            {checkingAuth ? (
              <p className="checkout-payment-note">Checking your account…</p>
            ) : user ? (
              <div className="checkout-account-active">
                <p>
                  Signed in as <strong>{user.name}</strong> ({user.email})
                </p>
                <button
                  type="button"
                  className="checkout-text-button"
                  onClick={handleSignOut}
                >
                  Sign out
                </button>
              </div>
            ) : (
              <>
                <div className="checkout-auth-tabs" role="group" aria-label="Account action">
                  <button
                    type="button"
                    className={authMode === "signin" ? "is-active" : ""}
                    onClick={() => {
                      setAuthMode("signin");
                      setAuthError("");
                      setAuthSuccess("");
                    }}
                  >
                    Sign in
                  </button>
                  <button
                    type="button"
                    className={authMode === "register" ? "is-active" : ""}
                    onClick={() => {
                      setAuthMode("register");
                      setAuthError("");
                      setAuthSuccess("");
                    }}
                  >
                    Create account
                  </button>
                </div>
                <form className="checkout-auth-form" onSubmit={handleAuthSubmit}>
                  {authMode === "register" && (
                    <>
                      <label className="checkout-field">
                        <span>Full name</span>
                        <input
                          name="name"
                          type="text"
                          autoComplete="name"
                          minLength={2}
                          maxLength={100}
                          required
                        />
                      </label>
                      <label className="checkout-field">
                        <span>Mobile number <small>(optional)</small></span>
                        <input
                          name="phone"
                          type="tel"
                          autoComplete="tel"
                          maxLength={24}
                          pattern="[0-9+() -]{7,24}"
                        />
                      </label>
                    </>
                  )}
                  <label className="checkout-field">
                    <span>Email address</span>
                    <input
                      name="email"
                      type="email"
                      autoComplete="email"
                      maxLength={254}
                      required
                    />
                  </label>
                  <label className="checkout-field">
                    <span>Password</span>
                    <input
                      name="password"
                      type="password"
                      autoComplete={
                        authMode === "register" ? "new-password" : "current-password"
                      }
                      minLength={authMode === "register" ? 12 : 1}
                      maxLength={128}
                      pattern={
                        authMode === "register"
                          ? "(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[^A-Za-z0-9]).{12,128}"
                          : undefined
                      }
                      title="Use at least 12 characters with uppercase, lowercase, a number, and a symbol."
                      required
                    />
                    {authMode === "register" && (
                      <small className="checkout-field-hint">
                        At least 12 characters with uppercase, lowercase, a number,
                        and a symbol.
                      </small>
                    )}
                  </label>
                  {authError && (
                    <p className="checkout-error" role="alert">
                      {authError}
                    </p>
                  )}
                  <button
                    className="checkout-secondary-submit"
                    type="submit"
                    disabled={authSubmitting}
                  >
                    {authSubmitting
                      ? "Please wait…"
                      : authMode === "register"
                        ? "Create account"
                        : "Sign in"}
                  </button>
                </form>
              </>
            )}
            {authSuccess && (
              <p className="checkout-auth-success" role="status">
                {authSuccess}
              </p>
            )}
          </section>

          <form
            ref={orderFormRef}
            className="checkout-order-form"
            onSubmit={handleOrderSubmit}
          >
            <section className="checkout-card" aria-labelledby="checkout-contact">
              <div className="checkout-section-heading">
                <span>01</span>
                <div>
                  <h2 id="checkout-contact">Contact information</h2>
                  <p>Who should we contact about this delivery?</p>
                </div>
              </div>

              <div className="checkout-field-grid">
                <label className="checkout-field checkout-field--full">
                  <span>Full name</span>
                  <input
                    type="text"
                    name="name"
                    autoComplete="name"
                    minLength={2}
                    maxLength={100}
                    value={customer.name}
                    onChange={updateCustomer}
                    required
                  />
                </label>
                <label className="checkout-field">
                  <span>Email address</span>
                  <input
                    type="email"
                    name="email"
                    autoComplete="email"
                    maxLength={254}
                    value={customer.email}
                    onChange={updateCustomer}
                    required
                  />
                </label>
                <label className="checkout-field">
                  <span>Mobile number</span>
                  <input
                    type="tel"
                    name="phone"
                    autoComplete="tel"
                    inputMode="tel"
                    maxLength={24}
                    pattern="[0-9+() -]{7,24}"
                    title="Enter a valid phone number."
                    value={customer.phone}
                    onChange={updateCustomer}
                    required
                  />
                </label>
              </div>
            </section>

            <section className="checkout-card" aria-labelledby="checkout-address">
              <div className="checkout-section-heading">
                <span>02</span>
                <div>
                  <h2 id="checkout-address">Delivery address</h2>
                  <p>Enter the address where you would like your order delivered.</p>
                </div>
              </div>

              <div className="checkout-field-grid">
                <label className="checkout-field checkout-field--full">
                  <span>Street address</span>
                  <input
                    type="text"
                    name="street"
                    autoComplete="address-line1"
                    maxLength={200}
                    value={customer.street}
                    onChange={updateCustomer}
                    required
                  />
                </label>
                <label className="checkout-field checkout-field--full">
                  <span>Apartment / landmark <small>(optional)</small></span>
                  <input
                    type="text"
                    name="apartment"
                    autoComplete="address-line2"
                    maxLength={200}
                    value={customer.apartment}
                    onChange={updateCustomer}
                  />
                </label>
                <label className="checkout-field">
                  <span>City</span>
                  <input
                    type="text"
                    name="city"
                    autoComplete="address-level2"
                    maxLength={100}
                    value={customer.city}
                    onChange={updateCustomer}
                    required
                  />
                </label>
                <label className="checkout-field">
                  <span>State</span>
                  <input
                    type="text"
                    name="state"
                    autoComplete="address-level1"
                    maxLength={100}
                    value={customer.state}
                    onChange={updateCustomer}
                    required
                  />
                </label>
                <label className="checkout-field">
                  <span>PIN code</span>
                  <input
                    type="text"
                    name="postalCode"
                    autoComplete="postal-code"
                    inputMode="numeric"
                    pattern="[0-9]{6}"
                    maxLength={6}
                    title="Enter a 6-digit PIN code."
                    value={customer.postalCode}
                    onChange={updateCustomer}
                    required
                  />
                </label>
                <label className="checkout-field checkout-field--full">
                  <span>Order notes <small>(optional)</small></span>
                  <textarea
                    name="notes"
                    rows={3}
                    maxLength={1000}
                    value={customer.notes}
                    onChange={updateCustomer}
                  />
                </label>
              </div>
            </section>

            <fieldset className="checkout-card checkout-payment">
              <legend className="checkout-payment-legend">
                <span aria-hidden="true">03</span>
                Payment method
              </legend>
              <label className="checkout-payment-option">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="cod"
                  checked={paymentMethod === "cod"}
                  onChange={() => setPaymentMethod("cod")}
                />
                <span>
                  <strong>Cash on Delivery</strong>
                  <small>Pay in cash when your order is delivered.</small>
                </span>
              </label>
              <label
                className={`checkout-payment-option${
                  configuration?.razorpayEnabled ? "" : " is-disabled"
                }`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  value="razorpay"
                  checked={paymentMethod === "razorpay"}
                  onChange={() => setPaymentMethod("razorpay")}
                  disabled={!configuration?.razorpayEnabled}
                />
                <span>
                  <strong>Razorpay (Test Mode)</strong>
                  <small>
                    {configuration?.razorpayEnabled
                      ? "Test transactions only. The server verifies payment before confirming your order."
                      : "Unavailable until Razorpay test credentials are configured on the server."}
                  </small>
                </span>
              </label>
            </fieldset>

            {orderError && (
              <p className="checkout-error" role="alert">
                {orderError}
              </p>
            )}

            {pendingVerification && (
              <div className="checkout-pending-verification" role="status">
                <p>
                  This payment is still awaiting server verification. It is not
                  confirmed yet.
                </p>
                <button
                  className="checkout-text-button"
                  type="button"
                  onClick={() => verifyPayment(pendingVerification)}
                  disabled={submitting}
                >
                  Retry payment verification
                </button>
              </div>
            )}

            {pendingCancellation && (
              <div className="checkout-pending-verification" role="alert">
                <p>
                  The pending test order must be cancelled before it can release
                  its reserved stock.
                </p>
                <button
                  className="checkout-text-button"
                  type="button"
                  onClick={retryPendingCancellation}
                  disabled={submitting}
                >
                  Retry cancellation
                </button>
              </div>
            )}

            {!user && !checkingAuth && (
              <p className="checkout-payment-note">
                Sign in or create an account above to place your order.
              </p>
            )}
            {serviceError && (
              <p className="checkout-demo-note">
                Orders are unavailable until the store API is connected.
              </p>
            )}
            <button
              className="checkout-submit"
              type="submit"
              disabled={
                submitting ||
                checkingAuth ||
                !user ||
                !quoteIsCurrent ||
                Boolean(cartResolution.error) ||
                Boolean(pendingVerification || pendingCancellation) ||
                (paymentMethod === "razorpay" &&
                  !configuration?.razorpayEnabled)
              }
            >
              {submitting
                ? "Processing securely…"
                : paymentMethod === "razorpay"
                  ? "Continue to Razorpay Test Checkout"
                  : "Place Cash on Delivery Order"}
            </button>
          </form>
        </div>

        <aside className="checkout-summary" aria-labelledby="checkout-summary-title">
          <div className="checkout-summary-heading">
            <h2 id="checkout-summary-title">Order summary</h2>
            <Link to="/cart">Edit cart</Link>
          </div>

          <div className="checkout-products">
            {displayRows.map((row, index) => {
              const quoteItem = quoteIsCurrent ? quote.items[index] : null;
              const firstCartItem = row.cartItems[0];
              return (
                <div className="checkout-product" key={row.product.id}>
                  <div className="checkout-product-image">
                    <img
                      src={firstCartItem.image || row.product.image || quoteItem?.image}
                      alt={quoteItem?.name || row.product.name}
                    />
                    <span>{row.quantity}</span>
                  </div>
                  <div className="checkout-product-info">
                    <h3>{quoteItem?.name || row.product.name}</h3>
                    <p>{formatPrice(row.product.price)} each</p>
                    <div className="checkout-quantity-control">
                      <button
                        type="button"
                        aria-label={`Decrease quantity of ${row.product.name}`}
                        disabled={row.quantity <= 1}
                        onClick={() => {
                          const itemToUpdate = row.cartItems.find(
                            (cartItem) => cartItem.quantity > 1
                          );
                          if (itemToUpdate) {
                            updateQuantity(itemToUpdate.id, -1);
                          } else if (row.cartItems.length > 1) {
                            removeItem(row.cartItems[0].id);
                          }
                        }}
                      >
                        −
                      </button>
                      <span>{row.quantity}</span>
                      <button
                        type="button"
                        aria-label={`Increase quantity of ${row.product.name}`}
                        disabled={row.quantity >= 99}
                        onClick={() =>
                          updateQuantity(firstCartItem.id, 1)
                        }
                      >
                        +
                      </button>
                      <button
                        type="button"
                        className="checkout-remove-item"
                        onClick={() =>
                          row.cartItems.forEach((cartItem) =>
                            removeItem(cartItem.id)
                          )
                        }
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                  <strong>
                    {formatPrice(
                      (quoteItem?.unitPrice ?? row.product.price) * row.quantity
                    )}
                  </strong>
                </div>
              );
            })}
          </div>

          <div className="checkout-coupon">
            <label htmlFor="checkout-coupon-code">Coupon code</label>
            <div className="checkout-coupon-control">
              <input
                id="checkout-coupon-code"
                type="text"
                autoComplete="off"
                maxLength={40}
                value={couponDraft}
                onChange={(event) => setCouponDraft(event.target.value)}
                disabled={Boolean(couponCode)}
              />
              {couponCode ? (
                <button type="button" onClick={removeCoupon}>
                  Remove
                </button>
              ) : (
                <button type="button" onClick={applyCoupon} disabled={quoteLoading}>
                  Apply
                </button>
              )}
            </div>
            {couponFeedback && (
              <p
                className={
                  activeQuoteError && couponCode
                    ? "checkout-coupon-error"
                    : ""
                }
                role="status"
              >
                {couponFeedback}
              </p>
            )}
          </div>

          <div className="checkout-totals" aria-live="polite">
            <div>
              <span>Product subtotal</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <div>
              <span>Shipping</span>
              <span>
                {shippingAmount === null
                  ? serviceError
                    ? "Unavailable"
                    : "Loading…"
                  : shippingAmount === 0
                    ? "Free"
                    : formatPrice(shippingAmount)}
              </span>
            </div>
            <div>
              <span>Discount</span>
              <span>{discountAmount ? `−${formatPrice(discountAmount)}` : "—"}</span>
            </div>
            <div className="checkout-grand-total">
              <strong>Total payable</strong>
              <strong>
                {totalAmount === null
                  ? serviceError
                    ? "Unavailable"
                    : "Loading…"
                  : formatPrice(totalAmount)}
              </strong>
            </div>
          </div>
          <p className="checkout-summary-footnote">
            {serviceError
              ? "Shipping and totals are unavailable until the store API reconnects."
              : quoteLoading
                ? "Refreshing prices and availability…"
                : activeQuoteError
                  ? activeQuoteError
                  : quoteIsCurrent
                    ? "Prices, stock, shipping and discounts are confirmed by the store API."
                    : "Current catalog prices are shown while the order quote is prepared."}
          </p>
        </aside>
      </div>
    </main>
  );
}

export default CheckoutPage;
