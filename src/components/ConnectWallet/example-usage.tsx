/**
 * EXAMPLE: How to use wallet integration with smart contracts
 * 
 * This file demonstrates various wallet integration patterns
 * that can be used throughout the application.
 */

"use client";

import { useAccount, useBalance, useReadContract, useWriteContract, useWaitForTransactionReceipt } from "wagmi";
import { parseEther, formatEther } from "viem";
import { useState } from "react";

// Example ERC20 Token Contract ABI (minimal)
const ERC20_ABI = [
  {
    inputs: [{ name: "account", type: "address" }],
    name: "balanceOf",
    outputs: [{ name: "", type: "uint256" }],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [
      { name: "spender", type: "address" },
      { name: "amount", type: "uint256" },
    ],
    name: "approve",
    outputs: [{ name: "", type: "bool" }],
    stateMutability: "nonpayable",
    type: "function",
  },
] as const;

// Example Staking Contract ABI (minimal)
const STAKING_ABI = [
  {
    inputs: [{ name: "amount", type: "uint256" }],
    name: "stake",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function",
  },
  {
    inputs: [],
    name: "withdraw",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function",
  },
  {
    inputs: [{ name: "user", type: "address" }],
    name: "getStakedAmount",
    outputs: [{ name: "", type: "uint256" }],
    stateMutability: "view",
    type: "function",
  },
] as const;

// Contract addresses (replace with actual addresses)
const MBLK_TOKEN_ADDRESS = "0x0000000000000000000000000000000000000000";
const STAKING_CONTRACT_ADDRESS = "0x0000000000000000000000000000000000000000";

export function ExampleStakingComponent() {
  const { address, isConnected } = useAccount();
  const [stakeAmount, setStakeAmount] = useState("");

  // Get native token balance (ETH, BNB, etc.)
  const { data: nativeBalance } = useBalance({
    address,
  });

  // Get MBLK token balance
  const { data: mblkBalance } = useReadContract({
    address: MBLK_TOKEN_ADDRESS,
    abi: ERC20_ABI,
    functionName: "balanceOf",
    args: address ? [address] : undefined,
  });

  // Get staked amount
  const { data: stakedAmount } = useReadContract({
    address: STAKING_CONTRACT_ADDRESS,
    abi: STAKING_ABI,
    functionName: "getStakedAmount",
    args: address ? [address] : undefined,
  });

  // Approve token spending
  const {
    writeContract: approve,
    data: approveHash,
    isPending: isApproving,
  } = useWriteContract();

  // Stake tokens
  const {
    writeContract: stake,
    data: stakeHash,
    isPending: isStaking,
  } = useWriteContract();

  // Wait for approval transaction
  const { isLoading: isApprovingConfirm, isSuccess: isApproveSuccess } =
    useWaitForTransactionReceipt({
      hash: approveHash,
    });

  // Wait for stake transaction
  const { isLoading: isStakingConfirm, isSuccess: isStakeSuccess } =
    useWaitForTransactionReceipt({
      hash: stakeHash,
    });

  const handleApprove = () => {
    if (!stakeAmount) return;

    approve({
      address: MBLK_TOKEN_ADDRESS,
      abi: ERC20_ABI,
      functionName: "approve",
      args: [STAKING_CONTRACT_ADDRESS, parseEther(stakeAmount)],
    });
  };

  const handleStake = () => {
    if (!stakeAmount) return;

    stake({
      address: STAKING_CONTRACT_ADDRESS,
      abi: STAKING_ABI,
      functionName: "stake",
      args: [parseEther(stakeAmount)],
    });
  };

  if (!isConnected) {
    return (
      <div className="text-white text-center p-8">
        <p>Please connect your wallet to continue</p>
      </div>
    );
  }

  return (
    <div className="bg-[#1a1a1a] rounded-[20px] p-6 text-white max-w-md mx-auto">
      <h2 className="text-2xl font-bold mb-4">Stake MBLK</h2>

      {/* Balances */}
      <div className="mb-6 space-y-2">
        <div className="flex justify-between">
          <span className="text-gray-400">Native Balance:</span>
          <span>
            {nativeBalance?.formatted} {nativeBalance?.symbol}
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-400">MBLK Balance:</span>
          <span>{mblkBalance ? formatEther(mblkBalance) : "0"} MBLK</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-400">Staked Amount:</span>
          <span>{stakedAmount ? formatEther(stakedAmount) : "0"} MBLK</span>
        </div>
      </div>

      {/* Input */}
      <div className="mb-4">
        <label className="block text-sm text-gray-400 mb-2">
          Amount to Stake
        </label>
        <input
          type="number"
          value={stakeAmount}
          onChange={(e) => setStakeAmount(e.target.value)}
          placeholder="0.0"
          className="w-full px-4 py-3 bg-[#252525] rounded-[12px] text-white outline-none focus:ring-2 focus:ring-[#FF7036]"
        />
      </div>

      {/* Actions */}
      <div className="space-y-3">
        <button
          onClick={handleApprove}
          disabled={isApproving || isApprovingConfirm || !stakeAmount}
          className="w-full py-3 bg-[#FF7036] hover:bg-[#ff8c5c] rounded-[12px] font-semibold disabled:opacity-50 disabled:cursor-not-allowed transition-all"
        >
          {isApproving || isApprovingConfirm
            ? "Approving..."
            : isApproveSuccess
            ? "Approved ✓"
            : "1. Approve MBLK"}
        </button>

        <button
          onClick={handleStake}
          disabled={
            !isApproveSuccess || isStaking || isStakingConfirm || !stakeAmount
          }
          className="w-full py-3 bg-gradient-purple rounded-[12px] font-semibold disabled:opacity-50 disabled:cursor-not-allowed transition-all"
        >
          {isStaking || isStakingConfirm
            ? "Staking..."
            : isStakeSuccess
            ? "Staked ✓"
            : "2. Stake MBLK"}
        </button>
      </div>

      {/* Transaction Links */}
      {(approveHash || stakeHash) && (
        <div className="mt-4 text-sm text-gray-400">
          {approveHash && (
            <div>
              Approve Tx:{" "}
              <a
                href={`https://etherscan.io/tx/${approveHash}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#FF7036] hover:underline"
              >
                View on Etherscan
              </a>
            </div>
          )}
          {stakeHash && (
            <div>
              Stake Tx:{" "}
              <a
                href={`https://etherscan.io/tx/${stakeHash}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#FF7036] hover:underline"
              >
                View on Etherscan
              </a>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

/**
 * OTHER USEFUL HOOKS AND PATTERNS
 */

// 1. Check if user is on the correct network
export function useRequireChain(requiredChainId: number) {
  const { chain } = useAccount();
  return chain?.id === requiredChainId;
}

// 2. Format large numbers with commas
export function formatNumber(value: string | number) {
  return Number(value).toLocaleString("en-US");
}

// 3. Shorten transaction hash
export function formatTxHash(hash: string) {
  return `${hash.slice(0, 6)}...${hash.slice(-4)}`;
}

// 4. Handle errors gracefully
export function handleContractError(error: any) {
  console.error("Contract error:", error);
  
  if (error.message.includes("user rejected")) {
    return "Transaction cancelled by user";
  }
  if (error.message.includes("insufficient funds")) {
    return "Insufficient funds for transaction";
  }
  return "Transaction failed. Please try again.";
}

