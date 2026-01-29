import { useState } from "react";
import WalletConnect from "./components/WalletConnect";
import DonateForm from "./components/DonateForm";
import TransactionList from "./components/TransactionList";
import "./App.css";

function App() {
  const [signer, setSigner] = useState(null);

  return (
    <div className="container">
      <h1>DApp Donasi Blokchain</h1>

      <div className="card">
        <WalletConnect setSigner={setSigner} />
      </div>

      {signer && (
        <div className="card">
          <DonateForm signer={signer} />
        </div>
      )}

      <div className="card">
        <TransactionList />
      </div>
    </div>
  );
}

export default App;
