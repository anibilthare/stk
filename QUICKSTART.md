# Wallet Integration Quick Start

## Setup

First, you'll need a WalletConnect Project ID. Head over to https://cloud.walletconnect.com/ and create a new project.

Add your Project ID to `.env.local`:
```env
NEXT_PUBLIC_WALLETCONNECT_PROJECTID=your_project_id_here
```

Then install and run:
```bash
npm install
npm run dev
```

## Basic Usage

The ConnectWallet component can be dropped anywhere in your app:

```tsx
import ConnectWallet from "@/components/ConnectWallet";

<ConnectWallet />
```

To check if a user is connected:

```tsx
import { useAccount } from "wagmi";

const { address, isConnected, chain } = useAccount();
```

## What's Supported

**Wallets:**
- MetaMask (browser extension)
- WalletConnect (works with Trust Wallet, Rainbow, etc.)
- Coinbase Wallet

**Networks:**
- Ethereum Mainnet
- Polygon
- BNB Chain
- Arbitrum
- Optimism

Plus testnets: Sepolia, Polygon Amoy, BSC Testnet

## Components

- **ConnectWallet** - The main button that handles everything
- **WalletModal** - Pops up when you click connect, lets you choose a wallet
- **WalletInfo** - Shows up once connected, displays address, balance, and network info

## Examples

Check out `src/components/ConnectWallet/example-usage.tsx` for examples of reading from and writing to smart contracts.

## Common Issues

**"MetaMask not detected"** - Make sure the extension is installed and refresh the page

**"WalletConnect not working"** - Double check your Project ID in `.env.local`

**Wrong network?** - Click on your connected wallet and use the network switcher
