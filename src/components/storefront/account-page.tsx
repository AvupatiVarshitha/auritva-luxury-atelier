import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { useStorefront } from "./store-context";

type AccountTab = "sign-in" | "register";

export function AccountPage() {
  const [tab, setTab] = useState<AccountTab>("sign-in");
  const { wishlist } = useStorefront();
  const isRegister = tab === "register";

  return (
    <section className="account-layout">
      <div className="account-layout__intro">
        <p className="eyebrow">YOUR AURITVA</p>
        <h1 className="serif-heading">A more personal edit.</h1>
        <p>Customer accounts are not connected in this preview. Sign-in details are not sent or stored, and no account is created here.</p>
      </div>

      <div className="account-panel">
        <div className="account-tabs" role="tablist" aria-label="Account access">
          <button type="button" role="tab" aria-selected={!isRegister} aria-pressed={!isRegister} onClick={() => setTab("sign-in")}>SIGN IN</button>
          <button type="button" role="tab" aria-selected={isRegister} aria-pressed={isRegister} onClick={() => setTab("register")}>CREATE ACCOUNT</button>
        </div>
        <form className="account-form" onSubmit={(event) => event.preventDefault()}>
          {isRegister && <div className="field"><label htmlFor="account-name">Full name</label><input id="account-name" autoComplete="name" disabled /></div>}
          <div className="field"><label htmlFor="account-email">Email address</label><input id="account-email" type="email" autoComplete="email" disabled /></div>
          <div className="field"><label htmlFor="account-password">Password</label><input id="account-password" type="password" autoComplete={isRegister ? "new-password" : "current-password"} disabled /></div>
          <button className="button button--dark" type="submit" disabled>{isRegister ? "CREATE ACCOUNT" : "SIGN IN"}</button>
        </form>
        <p className="account-message">Account authentication is not yet connected. No credentials will be accepted in this preview.</p>
        <div className="account-summary">
          <h2>Your saved pieces</h2>
          <p>{wishlist.length} {wishlist.length === 1 ? "piece is" : "pieces are"} saved in this browser.</p>
          <div className="account-summary__links"><Link to="/wishlist">VIEW WISHLIST</Link></div>
          <h2>Order history</h2>
          <p>Orders will appear here when customer accounts and checkout are connected.</p>
        </div>
      </div>
    </section>
  );
}