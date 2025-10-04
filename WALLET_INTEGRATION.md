# Wallet Integration Guide

## Overview

We're using wagmi (a React hooks library for Ethereum) to handle wallet connections. This gives us support for MetaMask, WalletConnect, and Coinbase Wallet across multiple blockchains.

## Getting Started

### Environment Setup

Create a `.env.local` file with your WalletConnect Project ID:

```env
NEXT_PUBLIC_WALLETCONNECT_PROJECTID=your_project_id_here

# Optional - custom RPC endpoints (uses public RPCs by default)
NEXT_PUBLIC_MAINNET_RPC_URL=
NEXT_PUBLIC_POLYGON_RPC_URL=
NEXT_PUBLIC_BSC_RPC_URL=
```

Get your Project ID from: https://cloud.walletconnect.com/

### Configuration

The wagmi config lives in `src/app/wagmi.ts`. It defines which chains and wallets we support:

```typescript
export const config = createConfig({
    chains: [mainnet, polygon, bsc, arbitrum, optimism, sepolia],
    connectors: [injected(), coinbaseWallet(), walletConnect()],
    transports: { ... }
});
```

## Components

### ConnectWallet

This is the main component you'll use. When disconnected, it shows a "Connect Wallet" button. Once connected, it displays the wallet info.

```tsx
import ConnectWallet from "@/components/ConnectWallet";

<ConnectWallet />
```

### WalletInfo

The connected state shows:
- Your wallet address
- Current balance
- A network switcher
- Link to view your address on the block explorer
- Disconnect option

### WalletModal

Handles the wallet selection process. Shows available wallets, manages the connection flow, and displays any errors. Has a 60 second timeout if the connection takes too long.

## Usage Examples

### Check if Connected

```tsx
import { useAccount } from "wagmi";

const { address, isConnected, chain } = useAccount();

if (isConnected) {
  console.log(`Connected to ${chain.name} with ${address}`);
}
```

### Display Balance

```tsx
import { useBalance } from "wagmi";

const { data: balance } = useBalance({ address });
console.log(`${balance?.formatted} ${balance?.symbol}`);
```

### Switch Networks

```tsx
import { useSwitchChain } from "wagmi";

const { switchChain } = useSwitchChain();

// Switch to Polygon
switchChain({ chainId: 137 });
```

### Read from a Contract

```tsx
import { useReadContract } from "wagmi";

const { data } = useReadContract({
  address: "0xYourContractAddress",
  abi: contractAbi,
  functionName: "balanceOf",
  args: [userAddress],
});
```

### Write to a Contract

```tsx
import { useWriteContract, useWaitForTransactionReceipt } from "wagmi";

const { writeContract, data: hash } = useWriteContract();

const handleStake = () => {
  writeContract({
    address: "0xYourContractAddress",
    abi: contractAbi,
    functionName: "stake",
    args: [amount],
  });
};

// Wait for transaction
const { isLoading, isSuccess } = useWaitForTransactionReceipt({ hash });
```

More examples in `src/components/ConnectWallet/example-usage.tsx`.

## Where It's Used

**Navbar** - Shows in the top right on all pages except `/stake`

**Stake Page** - Centered button with a "Connect your wallet to start staking" message. The navbar button is hidden on this page to avoid duplication.

## Styling

The components match the existing design system:
- Primary orange: `#FF7036`
- Background: `#151316`
- Connected state: Green gradient
- Same hover effects and border radius as the rest of the app

## Troubleshooting

**MetaMask doesn't show up**
- Install the MetaMask browser extension
- Refresh the page after installing

**WalletConnect QR code won't appear**
- Verify your Project ID is correct in `.env.local`
- Make sure the env file is in the root directory

**Connection times out**
- The timeout is 60 seconds - if it takes longer than that, something's probably wrong
- Check that your wallet is unlocked
- Try disconnecting and reconnecting

**Need to switch networks?**
- Click your connected wallet address
- Use the network dropdown
- MetaMask will prompt you to add the network if you don't have it

## Security Notes

- Don't commit your `.env.local` file (it's in `.gitignore`)
- Always validate user inputs before sending transactions
- Use HTTPS in production
- Keep your dependencies up to date

## Supported Networks

| Network | Chain ID |
|---------|----------|
| Ethereum Mainnet | 1 |
| Polygon | 137 |
| BNB Chain | 56 |
| Arbitrum | 42161 |
| Optimism | 10 |
| Sepolia (testnet) | 11155111 |
| Polygon Amoy (testnet) | 80002 |
| BSC Testnet | 97 |
