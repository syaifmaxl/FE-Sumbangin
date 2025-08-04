"use client";

import { useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

import {
  FiLock,
  FiGlobe,
  FiTrendingUp,
  FiKey,
  FiUsers,
  FiChevronsDown,
} from "react-icons/fi";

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
  {
    icon: <FiKey className="h-8 w-8 text-primary" />,
    title: "Kontrol Penuh",
    description:
      "Kamu memiliki kontrol 100% atas dana yang terkumpul. Tidak ada pihak ketiga yang bisa membekukan atau menahan asetmu.",
  },
  {
    icon: <FiUsers className="h-8 w-8 text-primary" />,
    title: "Jangkauan Global",
    description:
      "Siapa saja di seluruh dunia dapat berdonasi secara langsung hanya dengan koneksi internet dan wallet, tanpa batasan geografis.",
  },
  {
    icon: <FiChevronsDown className="h-8 w-8 text-primary" />,
    title: "Biaya Rendah",
    description:
      "Hanya membayar biaya gas jaringan yang minimal. Lebih banyak donasi yang sampai ke tujuan, bukan terpotong oleh biaya platform.",
  },
];


export function FeaturedInfo() {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".feature-card", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%", 
          toggleActions: "play none none none",
        },
        opacity: 0,
        y: 100,
        duration: 0.8,
        stagger: 0.2,
        ease: "power3.out",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="featured-info"
      className="w-full flex justify-center py-24 sm:py-32 px-6"
    >
      <div className="w-full max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold">Donasi Era Baru</h2>
          <p className="mt-4 max-w-2xl mx-auto text-base-content/70">
            Memanfaatkan kekuatan blockchain untuk kebaikan yang lebih besar.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="feature-card glass-card rounded-2xl p-8 text-center flex flex-col items-center"
            >
              <div className="mb-6">{feature.icon}</div>
              <h3 className="text-xl font-bold mb-4">{feature.title}</h3>
              <p className="text-base-content/70">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
