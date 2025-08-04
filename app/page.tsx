"use client";

import { ConnectButton } from "@rainbow-me/rainbowkit";
import { useAccount } from "wagmi";
import { useReadContract, useWriteContract } from "wagmi";
import { useState, useRef, useLayoutEffect } from "react";
import { campaignFactoryAddress, campaignFactoryAbi } from "@/constants";
import { CampaignCard } from "./components/CampaignCard";
import Link from "next/link";
import gsap from "gsap";
import Scene3D from "./components/Scene3D";
import { SiReact } from "react-icons/si";
import { FeaturedInfo } from "./components/FeaturedInfo";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FiGlobe, FiLock, FiTrendingUp } from "react-icons/fi";
import { CircularScrollProgress } from "./components/CircularScrollProgress";


gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

function HeroSection() {
  const heroRef = useRef(null);

  const handleScrollDown = () => {
    gsap.to(window, {
      duration: 1.5,
      scrollTo: {
        y: "#featured-info",
        offsetY: 120,
      },
      ease: "power3.inOut",
    });
  };

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.5 });
      tl.from(".hero-title", {
        opacity: 0,
        y: 50,
        duration: 0.8,
        ease: "power3.out",
      })
        .from(
          ".hero-p",
          { opacity: 0, y: 30, duration: 0.6, ease: "power3.out" },
          "-=0.5"
        )
        .from(
          ".tech-logos > *",
          { opacity: 0, y: 20, stagger: 0.1, ease: "power3.out" },
          "-=0.3"
        )
        .from(
          ".scroll-indicator",
          { opacity: 0, y: 10, duration: 1.0, ease: "power2.inOut" },
          "+=0.5"
        );
    }, heroRef);
    return () => ctx.revert();
  }, []);

  return (
    <div className="relative w-full flex flex-col items-center justify-center min-h-screen text-center">
      <Scene3D />
      <div className="absolute inset-0 bg-gradient-to-t from-base-100 via-base-100/70 to-transparent z-10"></div>

      <div ref={heroRef} className="relative z-20 flex flex-col items-center">
        <h1
          className="hero-title font-heading text-5xl md:text-8xl font-extrabold tracking-tighter bg-clip-text text-transparent 
    /* ✅ PERBAIKAN: Panggil gradien dari CSS Variables */
    bg-gradient-to-br from-[var(--grad-from)] via-[var(--grad-via)] to-[var(--grad-to)]
    pb-4 drop-shadow-lg"
        >
          Decentralized Giving
        </h1>
        <p className="hero-p mt-2 max-w-2xl mx-auto text-xl md:text-2xl text-base-content/80 text-balance leading-relaxed drop-shadow-md">
          Platform donasi Web3 yang transparan, aman, dan mengubah dunia. Satu
          donasi, satu kebaikan.
        </p>
        <div className="tech-logos mt-6 flex items-center space-x-6 text-base-content/60">
          <p className="text-sm font-semibold">Dibangun dengan:</p>
          <div className="flex items-center gap-4 text-2xl">
            {/* <SiAvalanche
              className="transition-colors hover:text-red-500"
              title="Avalanche"
            /> */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="transition-colors hover:text-base-content"
            >
              <title>Wagmi</title>
              <path d="M12.253 2.182a.5.5 0 01.528.01l9.46 7.433a.5.5 0 01-.434.872l-2.45-3.042v10.51a.5.5 0 01-1 .04V9.897l-2.583 3.203a.5.5 0 01-.767-.64l3.125-3.875-3.125-3.875a.5.5 0 01.24-.87l2.584 3.204V6.027l-4.73-3.718a.5.5 0 01-.26-.427zm-1.037.427L1.75 6.327a.5.5 0 00.24.87L5.115 4.02l3.125 3.875a.5.5 0 00.767-.64L6.424 4.052V14.1a.5.5 0 001-.04V3.548L4.25 6.327a.5.5 0 00.24.87L7.615 4.02l3.125 3.875a.5.5 0 00.767-.64L8.924 4.052V2.62a.5.5 0 00-.708-.41z" />
            </svg>
            <SiReact
              className="transition-colors hover:text-cyan-400"
              title="React/Next.js"
            />
          </div>
        </div>
      </div>

      <button
        onClick={handleScrollDown}
        className="scroll-indicator absolute bottom-10 z-20 flex flex-col items-center group cursor-pointer"
      >
        <p className="text-sm text-base-content/60 mb-2 transition-colors group-hover:text-primary">
          Jelajahi Campaign
        </p>
        <svg
          className="w-6 h-6 text-base-content/60 animate-bounce transition-colors group-hover:text-primary"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M19 14l-7 7m0 0l-7-7m7 7V3"
          ></path>
        </svg>
      </button>
    </div>
  );
}
const features = [
  {
    icon: <FiLock className="h-8 w-8 text-primary" />,
    title: "Transparansi Penuh",
    description:
      "Setiap donasi dicatat di blockchain Avalanche. Semua aliran dana bisa diaudit oleh siapa saja, kapan saja.",
  },
  {
    icon: <FiGlobe className="h-8 w-8 text-primary" />,
    title: "Tanpa Perantara",
    description:
      "Dana donasi langsung masuk ke wallet pembuat campaign. Tidak ada potongan tersembunyi atau birokrasi yang rumit.",
  },
  {
    icon: <FiTrendingUp className="h-8 w-8 text-primary" />,
    title: "Efisien & Cepat",
    description:
      "Transaksi lintas negara menjadi mudah dan cepat. Bantuan bisa tersalurkan dalam hitungan menit, bukan hari.",
  },
];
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

export default function Home() {
  const { isConnected } = useAccount();

  return (
    <div className="min-h-screen w-full overflow-x-hidden text-base-content">
      <main className="w-full">
        {isConnected ? (
          <div className="w-full flex flex-col items-center pt-32 px-6 md:px-8">
            <div className="w-full max-w-7xl flex justify-between items-center mb-10">
              <h2 className="text-4xl font-bold">Jelajahi Campaign</h2>
              <Link href="/create-campaign" className="btn btn-primary">
                + Buat Campaign Baru
              </Link>
            </div>
            <CampaignList />
            <FeaturedInfo />
            <CircularScrollProgress />
          </div>
        ) : (
          <>
            <HeroSection />
            <div className="w-full flex justify-center px-6 md:px-8 relative z-10">
              <FeaturedInfo />
            </div>
          </>
        )}
      </main>

      <footer className="w-full text-center text-base-content/60 text-sm relative z-10 pt-12 pb-8">
        <p>Dibangun di atas Jaringan Avalanche. © 2025 Sumbangin.</p>
      </footer>
    </div>
  );
}