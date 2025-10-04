"use client";

import { useAccount, useBalance, useDisconnect, useSwitchChain } from "wagmi";
import { useState, useEffect, useRef } from "react";
import Image from "next/image";

export default function WalletInfo() {
  const { address, chain } = useAccount();
  const { disconnect } = useDisconnect();
  const { chains, switchChain } = useSwitchChain();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const { data: balance } = useBalance({
    address,
  });

  const formatAddress = (addr: string) => {
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
  };

  const formatBalance = (value: string) => {
    const num = parseFloat(value);
    return num.toFixed(4);
  };

  const copyAddress = async () => {
    if (address) {
      await navigator.clipboard.writeText(address);
      alert("Address copied to clipboard!");
    }
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  if (!address) return null;

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        type="button"
        className="hover:scale-105 duration-300 ease-in-out w-[164px] h-[60px] rounded-[40px] text-white font-bold text-[16px] flex items-center justify-center gap-2"
        style={{ background: 'linear-gradient(90deg, #10b981 0%, #059669 100%)' }}
      >
        <Image
          src="/images/wallet.png"
          alt="Wallet"
          width={20}
          height={20}
          unoptimized
          style={{ width: '20px', height: '20px' }}
        />
        <span className="text-white font-semibold text-sm">
          {formatAddress(address)}
        </span>
      </button>

      {isOpen && (
        <div className="absolute top-full mt-2 right-0 bg-[#1a1a1a] border-2 border-[#FF7036] rounded-[16px] shadow-xl z-[100] min-w-[280px] p-4">
          <div className="space-y-4">
            {/* Address */}
            <div>
              <p className="text-gray-400 text-xs mb-1">Address</p>
              <div className="flex items-center justify-between gap-2">
                <p className="text-white font-mono text-sm">
                  {formatAddress(address)}
                </p>
                <button
                  onClick={copyAddress}
                  className="text-[#FF7036] hover:text-[#ff8c5c] text-xs"
                >
                  Copy
                </button>
              </div>
            </div>

            {/* Balance */}
            {balance && (
              <div>
                <p className="text-gray-400 text-xs mb-1">Balance</p>
                <p className="text-white font-semibold">
                  {formatBalance(balance.formatted)} {balance.symbol}
                </p>
              </div>
            )}

            {/* Chain Switcher in Dropdown */}
            {chain && (
              <div>
                <p className="text-gray-400 text-xs mb-1">Network</p>
                <p className="text-white font-semibold mb-2">{chain.name}</p>
                <div className="space-y-1">
                  {chains.map((c) => (
                    <button
                      key={c.id}
                      onClick={() => switchChain({ chainId: c.id })}
                      disabled={c.id === chain.id}
                      className={`w-full text-left px-3 py-2 rounded-lg transition-all text-sm ${
                        c.id === chain.id
                          ? "bg-[#FF7036] text-white cursor-default"
                          : "text-gray-300 hover:bg-[#303030]"
                      } disabled:opacity-100`}
                    >
                      {c.name} {c.id === chain.id && "✓"}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="pt-2 border-t border-gray-700 space-y-2">
              {chain?.blockExplorers?.default?.url && address ? (
                <a
                  href={`${chain.blockExplorers.default.url}/address/${address}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full text-left px-3 py-2 text-white hover:bg-[#303030] rounded-lg transition-all text-sm flex items-center gap-2 cursor-pointer"
                  onClick={() => console.log('Opening explorer:', `${chain?.blockExplorers?.default?.url}/address/${address}`)}
                >
                  <Image
                    src="/images/LinkIcon.png"
                    alt="Explorer"
                    width={16}
                    height={16}
                    unoptimized
                    style={{ width: '16px', height: '16px' }}
                  />
                  View on Explorer
                </a>
              ) : (
                <button
                  onClick={() => alert('Block explorer not available for this network')}
                  className="w-full text-left px-3 py-2 text-gray-500 rounded-lg transition-all text-sm flex items-center gap-2 cursor-not-allowed"
                  disabled
                >
                  <Image
                    src="/images/LinkIcon.png"
                    alt="Explorer"
                    width={16}
                    height={16}
                    unoptimized
                    style={{ width: '16px', height: '16px' }}
                  />
                  View on Explorer (Not Available)
                </button>
              )}
              <button
                onClick={() => {
                  disconnect();
                  setIsOpen(false);
                }}
                className="w-full text-left px-3 py-2 text-red-400 hover:bg-[#303030] rounded-lg transition-all text-sm flex items-center gap-2"
              >
                <Image
                  src="/images/Exit.png"
                  alt="Disconnect"
                  width={16}
                  height={16}
                  unoptimized
                  style={{ width: '16px', height: '16px' }}
                />
                Disconnect
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

