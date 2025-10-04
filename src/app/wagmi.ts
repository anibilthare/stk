import { http, createConfig } from "wagmi";
import { 
    mainnet, 
    polygon, 
    bsc, 
    arbitrum, 
    optimism,
    sepolia,
    polygonAmoy,
    bscTestnet
} from "wagmi/chains";
import {
    coinbaseWallet,
    injected,
    walletConnect,
} from "wagmi/connectors";

const metadata = {
    name: "MBLK - Magical Blocks",
    url: "https://mblk.bezogia.com/",
    description: "Magical Blocks ($MBLK) is the ERC20 utility token for Legends of Bezogia",
    icons: ["https://mblk.bezogia.com/images/MBLKICON.png"],
};

// Get WalletConnect project ID from environment
const projectId = process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECTID || "";

// Define supported chains (mainnet + testnets)
const chains = [
    mainnet, 
    polygon, 
    bsc, 
    arbitrum, 
    optimism,
    sepolia,
    polygonAmoy,
    bscTestnet
] as const;

// Create config with singleton pattern to prevent multiple initializations
export const config = createConfig({
    chains,
    connectors: [
        injected(),
        coinbaseWallet({ 
            appName: metadata.name,
            appLogoUrl: metadata.icons[0],
            headlessMode: false,
        }),
        walletConnect({
            metadata,
            showQrModal: true,
            projectId,
            qrModalOptions: {
                themeMode: 'dark',
            },
            // Reduce connection timeout
            relayUrl: 'wss://relay.walletconnect.com',
        }),
    ],
    transports: {
        [mainnet.id]: http(process.env.NEXT_PUBLIC_MAINNET_RPC_URL),
        [polygon.id]: http(process.env.NEXT_PUBLIC_POLYGON_RPC_URL),
        [bsc.id]: http(process.env.NEXT_PUBLIC_BSC_RPC_URL),
        [arbitrum.id]: http(),
        [optimism.id]: http(),
        [sepolia.id]: http(),
        [polygonAmoy.id]: http(),
        [bscTestnet.id]: http(),
    },
    // Batch multiple requests together for better performance
    batch: {
        multicall: true,
    },
    ssr: true,
});
  