"use client";

import { useSwitchChain, useAccount } from "wagmi";
import { useState } from "react";
import Image from "next/image";

export default function ChainSwitcher() {
  const { chain } = useAccount();
  const { chains, switchChain, isPending } = useSwitchChain();
  const [isOpen, setIsOpen] = useState(false);

  const getChainIcon = (chainId: number) => {
    switch (chainId) {
      case 1: // Ethereum
        return "/images/ETH.png";
      case 137: // Polygon
        return "/images/ecosystem/NFT.png";
      case 56: // BSC
        return "/images/BNB.png";
      default:
        return "/images/MBLKICON.png";
    }
  };

  if (!chain) return null;

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2 bg-[#252525] hover:bg-[#303030] rounded-[20px] border border-[#FF7036] transition-all duration-300"
      >
        <Image
          src={getChainIcon(chain.id)}
          alt={chain.name}
          width={24}
          height={24}
          className="rounded-full"
        />
        <span className="text-white text-sm font-semibold hidden sm:inline">
          {chain.name}
        </span>
        <svg
          className={`w-4 h-4 text-white transition-transform ${
            isOpen ? "rotate-180" : ""
          }`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute top-full mt-2 right-0 bg-[#1a1a1a] border-2 border-[#FF7036] rounded-[12px] shadow-xl z-50 min-w-[200px]">
          <div className="p-2">
            <p className="text-gray-400 text-xs px-3 py-2">Switch Network</p>
            {chains.map((c) => (
              <button
                key={c.id}
                onClick={() => {
                  switchChain({ chainId: c.id });
                  setIsOpen(false);
                }}
                disabled={c.id === chain.id || isPending}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-all ${
                  c.id === chain.id
                    ? "bg-[#FF7036] text-white cursor-default"
                    : "hover:bg-[#303030] text-white"
                } disabled:opacity-50`}
              >
                <Image
                  src={getChainIcon(c.id)}
                  alt={c.name}
                  width={20}
                  height={20}
                  className="rounded-full"
                />
                <span className="text-sm font-medium">{c.name}</span>
                {c.id === chain.id && (
                  <span className="ml-auto text-xs">✓</span>
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

