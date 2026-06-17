import React, { useState } from "react";
import Web3 from "web3";

import "./index.css";
import Header from "../../components/header";
import Footer from "../../components/footer";

function Wallet() {
  const [address, setAddress] = useState("");
  const [ethBalance, setEthBalance] = useState("");
  const [toAddress, setToAddress] = useState("");
  const [ethAmount, setEthAmount] = useState("");

  const handleConnect = async () => {
    try {
      if (!window.ethereum) {
        alert("MetaMask is not installed");
        return;
      }

      const web3 = new Web3(window.ethereum);

      const userAccounts = await window.ethereum.request({
        method: "eth_requestAccounts",
      });

      const currentAccount = userAccounts[0];
      setAddress(currentAccount);

      const balanceWei = await web3.eth.getBalance(currentAccount);
      const balanceEth = web3.utils.fromWei(balanceWei, "ether");

      setEthBalance(balanceEth);
    } catch (err) {
      console.log(err);
      alert("Unable to connect wallet");
    }
  };

  const handleSend = async () => {
    try {
      if (!window.ethereum) {
        alert("MetaMask is not available");
        return;
      }

      const web3 = new Web3(window.ethereum);

      await web3.eth.sendTransaction({
        from: address,
        to: toAddress,
        value: web3.utils.toWei(ethAmount, "ether"),
      });

      alert("Transaction completed");
    } catch (err) {
      console.log(err);
      alert("Transaction failed");
    }
  };

  return (
    <div>
      <Header />

      <div className="wallet">
        <h2>Wallet Dashboard</h2>

        <button onClick={handleConnect}>Connect Wallet</button>

        <div>
          <p>Wallet: {address || "-"}</p>
          <p>Balance: {ethBalance ? `${ethBalance} ETH` : "-"}</p>
        </div>

        <h3>Transfer ETH</h3>

        <input
          type="text"
          placeholder="Receiver wallet address"
          value={toAddress}
          onChange={(e) => setToAddress(e.target.value)}
        />

        <input
          type="text"
          placeholder="Amount in ETH"
          value={ethAmount}
          onChange={(e) => setEthAmount(e.target.value)}
        />

        <button onClick={handleSend}>Send</button>
      </div>

      <Footer />
    </div>
  );
}

export default Wallet;