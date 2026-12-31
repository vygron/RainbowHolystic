"use client";

/** The shop did not answer. */
export default function AccountError() {
  return (
    <div role="alert" className="shop-card">
      <p>We couldn’t load your account just now. Please try again in a moment.</p>
      <button type="button" onClick={() => window.location.reload()} className="shop-btn mt-4">Try again</button>
    </div>
  );
}
