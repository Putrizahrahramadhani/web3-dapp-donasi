import { ethers } from "ethers";
import ABI from "../DonationABI.json";

const CONTRACT_ADDRESS = "0x89213126B2Cb641D7864cD41cF72291e37DB0B88";

function DonateForm({ signer }) {
  async function handleDonate(e) {
    e.preventDefault();
    const amount = e.target.amount.value;

    try {
      const contract = new ethers.Contract(
        CONTRACT_ADDRESS,
        ABI,
        signer
      );

      const tx = await contract.donate({
        value: ethers.parseEther(amount)
      });

      await tx.wait();

      await fetch("http://localhost:5000/api/transactions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          donor_address: await signer.getAddress(),
          amount_eth: amount,
          tx_hash: tx.hash
        })
      });

      alert("Donasi berhasil!");
      e.target.reset();
    } catch (err) {
      console.error(err);
      alert("Donasi gagal");
    }
  }

  return (
    <div>
      <h3>Donasi ETH</h3>
      <form onSubmit={handleDonate}>
        <input
          type="number"
          step="0.001"
          min="0.001"
          name="amount"
          placeholder="Jumlah ETH"
          required
        />
        <button type="submit">Donasi</button>
      </form>
    </div>
  );
}

export default DonateForm;
