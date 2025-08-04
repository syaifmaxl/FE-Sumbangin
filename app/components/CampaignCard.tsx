"use client";

import { useReadContract } from "wagmi";
import { campaignAbi } from "@/constants";

interface CampaignCardProps {
  address: `0x${string}`;
}

export function CampaignCard({ address }: CampaignCardProps) {
  const { data: judul, isLoading: judulLoading } = useReadContract({
    address,
    abi: campaignAbi.abi,
    functionName: "judul",
  });

  const { data: deskripsi, isLoading: descLoading } = useReadContract({
    address,
    abi: campaignAbi.abi,
    functionName: "deskripsi",
  });

  return (
    <div className="glass-card campaign-card rounded-2xl p-6 flex flex-col transition-all duration-300 hover:border-blue-400/50 hover:scale-[1.02]">
      <div className="w-full h-32 bg-gray-700/50 rounded-lg mb-4 animate-pulse"></div>
      <div className="flex-grow">
        {judulLoading ? (
          <div className="h-6 w-3/4 bg-gray-700/50 rounded animate-pulse"></div>
        ) : (
          <h3 className="text-xl font-bold text-white truncate">
            {String(judul)}
          </h3>
        )}
        {descLoading ? (
          <div className="h-4 w-full mt-3 bg-gray-700/50 rounded animate-pulse"></div>
        ) : (
          <p className="text-sm text-gray-400 mt-2 h-10 overflow-hidden text-ellipsis">
            {String(deskripsi)}
          </p>
        )}
      </div>
      <div className="mt-6">
        <p className="text-xs text-gray-500 font-mono truncate" title={address}>
          {address}
        </p>
        <button className="btn btn-primary btn-outline mt-4 w-full border-blue-400/50 text-blue-400 hover:bg-blue-400 hover:text-gray-900">
          Donasi Sekarang
        </button>
      </div>
    </div>
  );
}
