"use client";

import { ConnectButton } from "@rainbow-me/rainbowkit";
import { motion } from "framer-motion";
import { FiUser } from "react-icons/fi";

export const CustomConnectButton = () => {
  return (
    <ConnectButton.Custom>
      {({
        account,
        chain,
        openAccountModal,
        openChainModal,
        openConnectModal,
        authenticationStatus,
        mounted,
      }) => {
        const ready = mounted && authenticationStatus !== "loading";
        const connected = ready && account && chain;

        return (
          <div
            {...(!ready && {
              "aria-hidden": true,
              style: { opacity: 0, pointerEvents: "none", userSelect: "none" },
            })}
          >
            {(() => {
              if (!connected) {
                return (
                  <motion.button
                    onClick={openConnectModal}
                    type="button"
                    className="relative btn btn-md rounded-full overflow-hidden border border-slate-400/50 text-base-content"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ type: "spring", stiffness: 400, damping: 15 }}
                  >
                    <span className="absolute inset-0 bg-slate-200/70 dark:bg-slate-800/70 backdrop-blur-sm"></span>

                    <span className="relative z-10 text-black dark:text-white">
                      Connect Wallet
                    </span>

                    <div className="absolute inset-x-0 bottom-[-12px] h-[25px] bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 blur-xl opacity-70"></div>
                  </motion.button>
                );
              }

              if (chain.unsupported) {
                return (
                  <motion.button
                    onClick={openChainModal}
                    type="button"
                    className="btn btn-error btn-md rounded-full"
                    whileHover={{ scale: 1.05 }}
                  >
                    Wrong Network
                  </motion.button>
                );
              }

              return (
                <button
                  onClick={openAccountModal}
                  type="button"
                  className="relative btn btn-md btn-ghost rounded-full flex items-center gap-2 overflow-hidden border border-slate-700/50"
                >
                  <span className="absolute inset-0 bg-slate-200/70 dark:bg-slate-800/70 backdrop-blur-sm"></span>

                  <div className="relative z-10 flex items-center gap-2">
                    {account.displayBalance ? `${account.displayBalance}` : ""}
                    <span className="hidden md:inline">
                      {account.displayName}
                    </span>
                    <FiUser className="inline md:hidden" />
                  </div>

                  <div className="absolute inset-x-0 bottom-[-12px] h-[25px] bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 blur-xl opacity-70"></div>
                </button>
              );
            })()}
          </div>
        );
      }}
    </ConnectButton.Custom>
  );
};
