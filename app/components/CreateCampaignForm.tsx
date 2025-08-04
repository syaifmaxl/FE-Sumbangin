"use client";
import { useState } from "react";
import { Web3Button, useContract } from "@thirdweb-dev/react";
import { campaignFactoryAddress } from "@/constants";

export function CreateCampaignForm() {
  const [judul, setJudul] = useState("");
  const [deskripsi, setDeskripsi] = useState("");

  const { contract: campaignFactoryContract } = useContract(
    campaignFactoryAddress
  );

  return (
    <div className="card w-full max-w-lg bg-base-200 shadow-xl p-6">
      <h2 className="text-2xl font-bold mb-4">Buat Campaign Baru</h2>
      <div className="form-control space-y-4">
        <div>
          <label className="label">
            <span className="label-text">Judul Campaign</span>
          </label>
          <input
            type="text"
            placeholder="Contoh: Bantu Pendidikan Anak"
            className="input input-bordered w-full"
            value={judul}
            onChange={(e) => setJudul(e.target.value)}
          />
        </div>
        <div>
          <label className="label">
            <span className="label-text">Deskripsi Singkat</span>
          </label>
          <textarea
            className="textarea textarea-bordered w-full"
            placeholder="Jelaskan tujuan campaignmu..."
            value={deskripsi}
            onChange={(e) => setDeskripsi(e.target.value)}
          ></textarea>
        </div>
        <Web3Button
          contractAddress={campaignFactoryAddress}
          action={(contract) =>
            contract.call("createCampaign", [judul, deskripsi])
          }
          onSuccess={() => alert("Campaign berhasil dibuat!")}
          onError={(error) => alert(`Error: ${error.message}`)}
          isDisabled={!judul || !deskripsi} 
        >
          Buat Campaign
        </Web3Button>
      </div>
    </div>
  );
}
