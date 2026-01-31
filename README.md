Nama       : Putri Zahraa Ramadhani
NIM        : 241111049
Mata Kuliah: Pemrograman Web
Kelas      : Informatika B
Ujian Akhir Semester – Full-Stack Blockchain Web Application

# DApp Donasi Blokchain – Pengembangan Full-Stack Web dengan Integrasi Blockchain
Project ini dibuat untuk memenuhi tugas Ujian Akhir Semester (UAS) mata kuliah Pemrograman Web.  
Aplikasi berupa DApp Donasi yang mengintegrasikan Frontend React, Backend Express, Database Supabase, dan Smart Contract Solidity pada jaringan Ethereum Sepolia Testnet.

## Deskripsi Aplikasi
Aplikasi ini pengguna bisa:
- Menghubungkan wallet MetaMask
- Menampilkan alamat wallet dan saldo ETH
- Melakukan donasi ETH ke smart contract
- Menampilkan daftar donasi melalui backend API

Aplikasi dikembangkan dengan pendekatan full-stack, responsif, dan  penanganan error dasar.

## Teknologi yang Digunakan

### Frontend
- React.js
- Ethers.js
- CSS (Flexbox)

### Backend
- Node.js
- Express.js
- REST API
- Supabase (PostgreSQL)

### Blockchain
- Solidity
- Ethereum Sepolia Testnet
- MetaMask
- Remix IDE

## Struktur Direktori Project
web3-dapp-uas/
├── backend/
│ ├── routes/
│ │ └── transaction.js
│ ├── .env
│ ├── package.json
│ ├── package-lock.json
│ └── server.js
│
├── frontend/
│ ├── public/
│ ├── src/
│ │ ├── components/
│ │ │ ├── DonateForm.js
│ │ │ ├── TransactionList.js
│ │ │ └── WalletConnect.js
│ │ ├── App.css
│ │ ├── App.js
│ │ ├── DonationABI.json
│ │ ├── index.css
│ │ └── index.js
│ ├── package.json
│ └── package-lock.json
│
├── smart-contracts/
│ └── DonationContract.sol
│
└── README.md

## Smart Contract
Smart contract `DonationContract` ditulis menggunakan Solidity dan memiliki fungsi utama:
- `donate()` → menerima donasi ETH
- `getDonorCount()` → menghitung jumlah donatur

Smart contract dideploy di jaringan Ethereum Sepolia Testnet.

## Langkah Instalasi & Cara Menjalankan Aplikasi

### 1. Clone Repository
- ```bash
- git clone https://github.com/username/web3-dapp-uas.git
- cd web3-dapp-uas

### 2. Menjalankan Backend
cd backend
npm install
node server.js

Backend berjalan di: http://localhost:5000
Endpoint API: GET /api/transactions

### 3. Menjalankan Frontend
cd frontend
npm install
npm start

Frontend berjalan di: http://localhost:3000

## Integrasi Blockchain
Network: Ethereum Sepolia Testnet
Wallet: MetaMask
Smart contract dideploy menggunakan Remix IDE

Faucet ETH Sepolia
Untuk mendapatkan ETH testnet: https://sepoliafaucet.com

## Fitur

### Frontend
Connect wallet MetaMask
Menampilkan alamat wallet
Menampilkan saldo ETH
Form donasi ETH
Menampilkan daftar donasi
Tampilan responsif (mobile & desktop)
Error handling saat koneksi wallet gagal

### Backend
REST API GET /api/transactions
Mengambil data donasi dari Supabase
Response JSON valid

### Blokchain
Interaksi smart contract menggunakan Ethers.js
Donasi ETH ke smart contract Sepolia

## Deployment & Testing
Backend: dijalankan secara lokal menggunakan Node.js
Frontend: dijalankan menggunakan npm start dan deploy di Vercel
Smart contract diuji pada jaringan Sepolia Testnet

## Screenshot Tampilan

### Halaman Utama Menampilkan Connect Wallet & List Donasi dekstop
[Home](screenshots/home-dekstop.png)

### Halaman Utama Menampilkan Connect Wallet & List Donasi mobile
[Home](screenshots/home-mobile.png)

### Menampilkan addres dan saldo wallet, form donasi & List Donasi dekstop
[Connect](screenshots/connectwallet-dekstop.png)

### Menampilkan addres dan saldo wallet, form donasi & List Donasi mobile
[Connect](screenshots/connectwallet-mobile.png)
