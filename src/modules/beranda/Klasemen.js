"use client";

import DefaultLayout from "@/components/Layout/DefaultLayout";
import React, { useState } from "react";
import Image from "next/image";
import { Button } from "@/components/Layout/Button";
import { Bell, BellOff } from "lucide-react";
import KlasemenBeranda from "@/components/Element/beranda/Klasemen";
import { NavbarResolver } from "@/components/Element/navbar/NavbarResolver";
import { useNotification } from "@/utils/hooks/useNotification";
import { isAppleDevice } from "@/utils/helpers/isAppleDevice";
import {
  NotificationActivationModal,
  NotificationDeactivationModal,
} from "@/components/Element/NotificationModal";
import { B2G, H7K } from "@/components/Element/Typography";

const Klasemen = () => {
  const { loading, initialChecking, isSubscribed, subscribe, unsubscribe } = useNotification();
  const [showActivationModal, setShowActivationModal] = useState(false);
  const [showDeactivationModal, setShowDeactivationModal] = useState(false);

  const handleNotificationClick = () => {
    if (isSubscribed) {
      setShowDeactivationModal(true);
    } else {
      setShowActivationModal(true);
    }
  };

  const handleActivate = async () => {
    setShowActivationModal(false);
    await subscribe();
  };

  const handleDeactivate = async () => {
    setShowDeactivationModal(false);
    await unsubscribe();
  };
  return (
    <DefaultLayout
      className="text-neutral-1000 overflow-hidden bg-neutral-100 bg-no-repeat text-sm"
      style={{
        backgroundImage:
          "url('/2025/porsenigama/assets/beranda/klasemen/jenitsu.svg'), url('/2025/porsenigama/assets/beranda/klasemen/target-kuning.svg')",
        backgroundPosition: "0% 0%, 103% 0%",
        backgroundSize: "13%, 19%",
      }}
    >
      <NavbarResolver />
      <section className="relative flex flex-col gap-6 lg:flex-row">
        <KlasemenBeranda />

        <div
          data-aos="fade-left"
          className="shadow-offset-purple relative order-1 flex-1 border border-neutral-300 bg-neutral-100 p-6 lg:order-2"
        >
          <div
            data-aos="flip-right"
            className="xs:-right-[1%] xs:top-[6%] absolute top-[10%] -right-[8%] z-10 h-full sm:-top-[3%] lg:top-[2%] lg:-right-[18%] xl:top-[1%] xl:-right-[8%]"
          >
            <Image
              src="/2025/porsenigama/assets/beranda/klasemen/michael-jordan.svg"
              alt="Michael Jordan Background"
              width={500}
              height={500}
              className="xs:w-[38vw] h-auto w-[42vw] object-contain sm:w-[30vw] md:h-full md:w-auto"
              priority
            />
          </div>

          <div className="relative z-20">
            <div className="flex">
              <div className="xs:w-[69%] w-[60%] lg:w-[60%]">
                <H7K className="md:text-[34px] md:leading-[51px]">
                  Bersiaplah untuk Meriahkan Gadjah Mada
                </H7K>
                <B2G className="mt-1 md:mr-10 md:text-[20px] md:leading-[30px]">
                  Dapatkan informasi terbaru dan ikuti keseruan Porsenigama 2025.
                </B2G>
                <Button
                  variant="purple"
                  className="xs:text-base mt-4 cursor-pointer text-[3vw] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:!bg-purple-700"
                  onClick={handleNotificationClick}
                  disabled={initialChecking || loading}
                >
                  <span>
                    {initialChecking
                      ? "Memeriksa..."
                      : isSubscribed
                        ? "Nonaktifkan Notifikasi"
                        : "Aktifkan Notifikasi"}
                  </span>
                  {isSubscribed ? (
                    <BellOff className="xs:h-[24px] xs:w-[24px] h-[4vw] w-[4vw] disabled:cursor-not-allowed" />
                  ) : (
                    <Bell className="xs:h-[24px] xs:w-[24px] h-[4vw] w-[4vw] disabled:cursor-not-allowed" />
                  )}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Modals */}
      <NotificationActivationModal
        isOpen={showActivationModal}
        onClose={() => setShowActivationModal(false)}
        onActivate={handleActivate}
        loading={loading}
      />
      <NotificationDeactivationModal
        isOpen={showDeactivationModal}
        onClose={() => setShowDeactivationModal(false)}
        onDeactivate={handleDeactivate}
        loading={loading}
      />
    </DefaultLayout>
  );
};

export default Klasemen;
