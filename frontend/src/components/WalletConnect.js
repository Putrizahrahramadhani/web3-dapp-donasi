import { useState } from "react";
import { ethers } from "ethers";

function WalletConnect({ setSigner }) {
  const [address, setAddress] = useState("");
  const [balance, setBalance] = useState("");

  async function connectWallet() {
    try {
      if (!window.ethereum) {
        alert("MetaMask belum terpasang");
        return;
      }

      const provider = new ethers.BrowserProvider(window.ethereum);
      await provider.send("eth_requestAccounts", []);

      const signer = await provider.getSigner();
      const addr = await signer.getAddress();

      const balanceWei = await provider.getBalance(addr);
      const balanceEth = ethers.formatEther(balanceWei);

      setSigner(signer);

      setAddress(addr);
      setBalance(balanceEth);
    } catch (err) {
      console.error(err);
      alert("Gagal connect wallet");
    }
  }

  return (
    <div>
      <button onClick={connectWallet}>Connect MetaMask</button>

      {address && <p>Wallet: {address}</p>}
      {balance && <p>Saldo: {balance} ETH</p>}
    </div>
  );
}

export default WalletConnect;
