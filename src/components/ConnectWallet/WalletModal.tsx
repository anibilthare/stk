"use client";

import { useConnect, useAccount } from "wagmi";
import { useEffect, useState } from "react";
import Image from "next/image";

// Prevent body scroll when modal is open
const useBodyScrollLock = (isLocked: boolean) => {
  useEffect(() => {
    if (isLocked) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isLocked]);
};

interface WalletModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function WalletModal({ isOpen, onClose }: WalletModalProps) {
  const { connectors, connect, isPending, isSuccess, error, reset } = useConnect();
  const { isConnected } = useAccount();
  const [connectionTimeout, setConnectionTimeout] = useState(false);

  useBodyScrollLock(isOpen);

  useEffect(() => {
    if (isSuccess || isConnected) {
      onClose();
    }
  }, [isSuccess, isConnected, onClose]);

  // Reset timeout when modal closes or connection succeeds
  useEffect(() => {
    if (!isOpen || isSuccess || isConnected) {
      setConnectionTimeout(false);
    }
  }, [isOpen, isSuccess, isConnected]);

  // Add timeout for pending connections
  useEffect(() => {
    let timeoutId: NodeJS.Timeout;
    if (isPending) {
      timeoutId = setTimeout(() => {
        setConnectionTimeout(true);
        reset();
      }, 60000); // 60 second timeout
    }
    return () => {
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, [isPending, reset]);

  const handleConnect = async (connector: any) => {
    try {
      setConnectionTimeout(false);
      await connect({ connector });
    } catch (err) {
      console.error('Connection error:', err);
      // Error will be displayed in the UI via the error state
    }
  };

  if (!isOpen) return null;

  const getConnectorIcon = (connectorName: string) => {
    const name = connectorName.toLowerCase();
    if (name.includes("metamask") || name.includes("injected")) {
      return "/images/wallets/metamask.svg";
    }
    if (name.includes("walletconnect")) {
      return "/images/wallets/walletconnect.svg";
    }
    if (name.includes("coinbase")) {
      return "/images/wallets/coinbase.svg";
    }
    return "/images/wallet.png";
  };

  const getConnectorName = (connectorName: string) => {
    if (connectorName.toLowerCase().includes("injected")) {
      return "MetaMask";
    }
    return connectorName;
  };

  const getConnectorDescription = (connectorName: string) => {
    const name = connectorName.toLowerCase();
    if (name.includes("metamask") || name.includes("injected")) {
      return "Connect using MetaMask browser extension";
    }
    if (name.includes("walletconnect")) {
      return "Scan QR code with any mobile wallet";
    }
    if (name.includes("coinbase")) {
      return "Use Coinbase Wallet extension or app";
    }
    return `Connect with ${connectorName}`;
  };

  return (
    <div
      className="fixed inset-0 flex items-center justify-center"
      style={{ 
        zIndex: 999999,
        backgroundColor: 'rgba(0, 0, 0, 0.98)',
      }}
      onClick={onClose}
    >
      <div
        className="bg-[#1a1a1a] rounded-[20px] p-8 w-[90%] max-w-[500px] border-2 border-[#FF7036] relative shadow-2xl"
        onClick={(e) => e.stopPropagation()}
        style={{ 
          maxHeight: '90vh', 
          overflowY: 'auto',
        }}
      >
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-white text-2xl font-bold">Connect Wallet</h2>
          <button
            onClick={onClose}
            className="text-white hover:text-gray-400 text-3xl leading-none"
          >
            ×
          </button>
        </div>

        <p className="text-gray-400 text-sm mb-6">
          Choose your preferred wallet to connect
        </p>

        <div className="space-y-3">
          {connectors
            .filter((connector, index, self) => {
              // Remove duplicate MetaMask entries (Injected is MetaMask)
              const name = connector.name.toLowerCase();
              if (name.includes('injected')) {
                // Only show if there's no other connector with 'metamask' in the name
                return !self.some((c, i) => i !== index && c.name.toLowerCase().includes('metamask'));
              }
              return true;
            })
            .map((connector) => (
            <button
              key={connector.uid}
              onClick={() => handleConnect(connector)}
              disabled={isPending}
              className="w-full flex items-center gap-4 p-4 bg-[#252525] hover:bg-[#303030] rounded-[12px] transition-all duration-300 hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed border border-transparent hover:border-[#FF7036]"
            >
              <Image
                src={getConnectorIcon(connector.name)}
                alt={connector.name}
                width={40}
                height={40}
                className="rounded-lg"
                unoptimized
                style={{ width: '40px', height: '40px' }}
              />
              <div className="flex-1 text-left">
                <p className="text-white font-semibold text-lg">
                  {getConnectorName(connector.name)}
                </p>
                <p className="text-gray-400 text-sm">
                  {getConnectorDescription(connector.name)}
                </p>
              </div>
              <Image
                src="/images/wallets/ArrowRight.png"
                alt="Arrow"
                width={20}
                height={20}
                unoptimized
                style={{ width: '20px', height: '20px' }}
              />
            </button>
          ))}
        </div>

        {isPending && (
          <div className="mt-4 text-center text-gray-400 text-sm">
            <div className="inline-block animate-spin rounded-full h-6 w-6 border-b-2 border-[#FF7036]"></div>
            <p className="mt-2">Connecting...</p>
          </div>
        )}

        {(error || connectionTimeout) && (
          <div className="mt-4 p-3 bg-red-900/30 border border-red-500 rounded-lg">
            <p className="text-red-400 text-sm text-center">
              {connectionTimeout 
                ? 'Connection timed out. Please make sure your wallet is installed and unlocked, then try again.'
                : error?.message.includes('reset') || error?.message.includes('rejected')
                ? 'Connection cancelled. Please try again.'
                : 'Failed to connect. Please make sure your wallet is installed and try again.'}
            </p>
          </div>
        )}

        <div className="mt-6 text-center text-gray-500 text-xs">
          <p>
            By connecting a wallet, you agree to our Terms of Service and Privacy
            Policy
          </p>
        </div>
      </div>
    </div>
  );
}

