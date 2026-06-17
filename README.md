
# ETH Wallet Integration App (React + Web3.js)

This is a simple Ethereum wallet application built using React and Web3.js. The main goal of this project is to demonstrate how a frontend application can interact with the Ethereum blockchain using MetaMask.

---

## Project Overview

This application allows users to connect their MetaMask wallet and perform basic blockchain operations such as viewing wallet details and sending ETH transactions.

It is built as a learning project to understand real-world Web3 integration with React.

---

## Features

- Connect MetaMask wallet
- Display connected wallet address
- Fetch and display ETH balance
- Send ETH to another wallet address
- Simple and clean UI for better user experience

---

## What was implemented in JavaScript (Wallet logic)

In the wallet page (React component), the following functionality was implemented:

- Connected MetaMask wallet using Web3 provider
- Retrieved and displayed connected wallet address
- Fetched ETH balance of the connected account
- Implemented ETH transfer functionality using MetaMask transaction signing
- Managed UI state using React hooks (useState)
- Handled user interactions for wallet connection and ETH transfer flow

---

## Tech Stack

- React.js
- Web3.js
- MetaMask (Ethereum wallet)
- JavaScript (ES6+)
- HTML & CSS

---

## Project Structure


src/
├── pages/
│ └── wallet/
│ └── index.js
├── components/
│ ├── header/
│ └── footer/
├── App.js
└── index.js


---

## How to Run This Project

### 1. Install dependencies

npm install


### 2. Start the development server

npm start


### 3. Open in browser

http://localhost:3000


---

## Requirements

- Node.js installed
- MetaMask browser extension installed
- Internet connection for blockchain interaction

---

## Important Notes

- Make sure MetaMask is unlocked before using the app
- Use test networks (like Sepolia) for safe transactions
- Real ETH transactions require gas fees

---

## Output

After running the project successfully:

- User can connect MetaMask wallet
- Wallet address is displayed on screen
- ETH balance is shown
- ETH can be sent to another wallet

---

## Purpose of the Project

This project was created to learn how Web3 applications work and how blockchain wallets can be integrated into modern React applications.

---

## Author

This project was built as a learning implementation to understand Web3 and React integration in real blockchain applications.
