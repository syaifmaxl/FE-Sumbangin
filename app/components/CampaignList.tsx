"use client";
import { useContract, useContractRead } from "@thirdweb-dev/react";
import { campaignFactoryAbi, campaignFactoryAddress } from "@/constants";
import { useLayoutEffect, useRef } from "react";
import { useReadContract } from "wagmi";
import { CampaignCard } from "./CampaignCard";

function CampaignList() {
  const { data: campaigns, isLoading } = useReadContract({
    address: campaignFactoryAddress as `0x${string}`,
    abi: campaignFactoryAbi.abi,
    functionName: "getAllCampaigns",
  });
  const gridRef = useRef(null);
  useLayoutEffect(() => {
    if (Array.isArray(campaigns) && campaigns.length > 0) {
      const ctx = gsap.context(() => {
        gsap.from(".campaign-card", {
          opacity: 0,
          y: 50,
          duration: 0.5,
          ease: "power3.out",
          stagger: 0.1,
          delay: 0.2,
        });
      }, gridRef);
      return () => ctx.revert();
    }
  }, [campaigns]);
  return (
    <div className="w-full max-w-7xl">
      {isLoading ? (
        <div className="text-center">
          <span className="loading loading-dots loading-lg"></span>
        </div>
      ) : (
        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {Array.isArray(campaigns) && campaigns.length > 0 ? (
            campaigns.map((address) => (
              <CampaignCard key={address} address={address as `0x${string}`} />
            ))
          ) : (
            <p className="col-span-full text-center text-gray-500 mt-10">
              Saatnya menjadi yang pertama membuat campaign kebaikan.
            </p>
          )}
        </div>
      )}
    </div>
  );
}