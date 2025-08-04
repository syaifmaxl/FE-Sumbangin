"use client";

import { useState } from "react";
import { useWriteContract } from "wagmi";
import { campaignFactoryAddress, campaignFactoryAbi } from "@/constants";
import Link from "next/link";

export default function CreateCampaignPage() {
  const [judul, setJudul] = useState("");
  const [deskripsi, setDeskripsi] = useState("");
  const { writeContract, isPending, isSuccess } = useWriteContract();

  const handleCreate = () => {
    writeContract({
      address: campaignFactoryAddress as `0x${string}`,
      abi: campaignFactoryAbi.abi,
      functionName: "createCampaign",
      args: [judul, deskripsi],
    });
  };

  return (
    <div className="min-h-screen top-16 flex flex-col items-center p-6 md:p-8">
      <header className="w-full max-w-2xl mt-20 top-16 flex justify-between items-center py-4 mb-10">
        <Link href="/" className="btn btn-ghost">
          &larr; Kembali
        </Link>
        <h1 className="text-2xl font-bold">Buat Campaign Baru</h1>
        <div className="w-20"></div> 
      </header>

      <main className="w-full flex flex-col items-center">
        <div className="w-full max-w-2xl glass-card rounded-2xl p-8 shadow-2xl">
          <h2 className="text-3xl font-bold mb-6 text-center text-white">
            Wujudkan Idemu
          </h2>
          <p className="text-center text-gray-400 mb-8 -mt-4">
            Mulai penggalangan dana di blockchain dalam hitungan detik.
          </p>
          <div className="form-control space-y-4">
            <input
              type="text"
              placeholder="Judul Campaign"
              className="glass-input"
              value={judul}
              onChange={(e) => setJudul(e.target.value)}
            />
            <textarea
              className="glass-input h-24"
              placeholder="Jelaskan tujuan muliamu..."
              value={deskripsi}
              onChange={(e) => setDeskripsi(e.target.value)}
            ></textarea>
            <button
              className="btn btn-primary h-12 text-base w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 border-0"
              disabled={!judul || !deskripsi || isPending}
              onClick={handleCreate}
            >
              {isPending ? (
                <span className="loading loading-spinner"></span>
              ) : (
                "Buat Campaign"
              )}
            </button>
            {isSuccess && (
              <p className="text-center text-green-400 mt-4">
                Campaign berhasil dibuat!
              </p>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
