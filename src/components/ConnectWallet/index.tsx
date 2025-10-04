"use client";

import { useState } from "react";
import { useAccount } from "wagmi";
import { usePathname } from "next/navigation";
import WalletModal from "./WalletModal";
import WalletInfo from "./WalletInfo";
import Image from "next/image";

export default function ConnectWallet() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { isConnected } = useAccount();
  const pathname = usePathname();
  
  // Check if we're on the stake page to show larger button
  const isStakePage = pathname === "/stake";

  const handleConnect = () => {
    setIsModalOpen(true);
  };

  const handleClose = () => {
    setIsModalOpen(false);
  };

  if (isConnected) {
    return <WalletInfo />;
  }

  return (
    <>
      <button
        onClick={handleConnect}
        type="button"
        className={`hover:scale-105 duration-300 ease-in-out bg-gradient-orange rounded-[40px] text-white font-bold flex items-center justify-center gap-2 ${
          isStakePage 
            ? 'w-[240px] md:w-[300px] lg:w-[375px] h-[65px] md:h-[79px] text-[18px] md:text-[24px]' 
            : 'w-[164px] h-[60px] text-[16px]'
        }`}
      >
        <Image 
          src="/images/wallet.png" 
          alt="Wallet" 
          width={isStakePage ? 30 : 24} 
          height={isStakePage ? 30 : 24}
          priority
          unoptimized
          style={{ width: 'auto', height: 'auto' }}
        />
        Connect Wallet
      </button>
      <WalletModal isOpen={isModalOpen} onClose={handleClose} />
    </>
  );
}

