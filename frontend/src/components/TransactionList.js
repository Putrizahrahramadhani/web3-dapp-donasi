import { useEffect, useState } from "react";

function TransactionList() {
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDonations = () => {
      fetch("http://localhost:5000/api/transactions")
        .then(res => res.json())
        .then(result => {
          setDonations(result.data || []);
          setLoading(false);
        })
        .catch(err => {
          console.error(err);
          setLoading(false);
        });
    };

    fetchDonations();

    // auto refresh 
    const interval = setInterval(fetchDonations, 5000);
    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return <p>Loading data donasi...</p>;
  }

  return (
    <div>
      <h3>List Donasi</h3>

      {donations.length === 0 && (
        <p>Belum ada donasi</p>
      )}

      {donations.map((d, index) => (
        <div key={index} style={{ marginBottom: "16px" }}>
          <p>
            <strong>Donor:</strong>{" "}
            {d.donor_address.slice(0, 6)}...
            {d.donor_address.slice(-4)}
          </p>

          <p>
            <strong>Jumlah:</strong> {d.amount_eth} ETH
          </p>

          <hr />
        </div>
      ))}
    </div>
  );
}

export default TransactionList;
