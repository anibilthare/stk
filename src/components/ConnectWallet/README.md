# ConnectWallet Components

These components handle wallet connections for the app.

## Components

### ConnectWallet (`index.tsx`)

This is the main component. It shows either a "Connect Wallet" button or the wallet info depending on whether the user is connected.

```tsx
import ConnectWallet from "@/components/ConnectWallet";

<ConnectWallet />
```

No props needed - it handles everything internally.

### WalletModal (`WalletModal.tsx`)

The modal that pops up when you click "Connect Wallet". Lists the available wallet options (MetaMask, WalletConnect, Coinbase) and handles the connection process.

Features:
- Shows loading state while connecting
- Displays error messages if something goes wrong
- Has a 60 second timeout (will show an error if connection takes longer)
- Closes automatically once connected

### WalletInfo (`WalletInfo.tsx`)

This is what shows up once you're connected. It displays:
- Your wallet address (shortened)
- Current ETH balance
- The network you're on
- A dropdown with more options:
  - Copy address
  - Switch networks
  - View on block explorer
  - Disconnect

### ChainSwitcher (`ChainSwitcher.tsx`)

A standalone component for switching networks. This is optional - the network switcher is already built into WalletInfo.

```tsx
import ChainSwitcher from "@/components/ConnectWallet/ChainSwitcher";

<ChainSwitcher />
```

## Usage

Drop it into your component:

```tsx
import ConnectWallet from "@/components/ConnectWallet";

function Header() {
  return (
    <nav>
      <div className="flex items-center gap-4">
        <Logo />
        <ConnectWallet />
      </div>
    </nav>
  );
}
```

Check connection status anywhere in your app:

```tsx
import { useAccount } from "wagmi";

function StakingPage() {
  const { address, isConnected } = useAccount();
  
  if (!isConnected) {
    return <p>Connect your wallet to start staking</p>;
  }
  
  return <StakingInterface address={address} />;
}
```

## Styling

Uses Tailwind and matches the app's design system. Main colors:
- `#FF7036` - Orange for disconnected state
- `#10b981` - Green for connected state
- `#1a1a1a` - Dark backgrounds

You can override styles by editing the component files directly or passing custom className props.

## Hooks Reference

These wagmi hooks are used throughout the components:

```tsx
import { 
  useAccount,      // Get connection state and address
  useConnect,      // Connect a wallet
  useDisconnect,   // Disconnect
  useBalance,      // Get wallet balance
  useSwitchChain   // Switch networks
} from "wagmi";
```

Quick example:

```tsx
const { address, isConnected } = useAccount();
const { data: balance } = useBalance({ address });

console.log(`Balance: ${balance?.formatted} ${balance?.symbol}`);
```

## Examples

Check `example-usage.tsx` for complete examples including:
- Reading contract data
- Writing to contracts (sending transactions)
- Handling transaction confirmations
- Listening to events

## Notes

- The modal locks body scrolling when it's open
- Network switching is handled by the wallet itself (MetaMask will prompt you)
- Block explorer links use each network's default explorer
- Connection has a 60 second timeout
- The app tries to auto-reconnect when you refresh the page
- On the `/stake` page, the navbar wallet button is hidden to avoid having two buttons
