"use client";

import { useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

const VideoPlayer = ({ onVideoEnd, onSkip }) => {
  const videoRef = useRef(null);
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);

  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

  useEffect(() => {
    const videoElement = videoRef.current;
    if (videoElement) {
      const handleVideoLoaded = () => {
        setIsVideoLoaded(true);
      };

      // Autoplay video
      videoElement.play().catch((error) => {
        setIsVideoLoaded(true);
      });

      const handleVideoEnd = () => {
        onVideoEnd();
      };

      videoElement.addEventListener("loadeddata", handleVideoLoaded);
      videoElement.addEventListener("ended", handleVideoEnd);

      return () => {
        videoElement.removeEventListener("loadeddata", handleVideoLoaded);
        videoElement.removeEventListener("ended", handleVideoEnd);
      };
    }
  }, [onVideoEnd]);

  return (
    <div className="flex h-screen flex-col items-center justify-center bg-neutral-100">
      <div className="relative z-5 flex !aspect-[9/16] h-screen items-center justify-center shadow-2xl">
        {/* Container video */}
        <div className="relative h-full w-full">
          <video
            ref={videoRef}
            className="aspect-[9/16] h-full w-full object-cover"
            controls={false}
            muted
            playsInline
          >
            <source src={`${basePath}/assets/permainan/opening.mp4`} type="video/mp4" />
          </video>

          {/* Skip button  */}
          {isVideoLoaded && (
            <button
              onClick={onSkip}
              className="bg-opacity-20 hover:bg-opacity-30 hover:text-purple-1000 absolute top-4 right-4 flex cursor-pointer flex-row items-center gap-2 rounded-lg bg-purple-700 px-[18px] py-[10px] text-sm text-[14px] font-medium text-white backdrop-blur-sm transition-all hover:bg-white sm:text-[16px]"
            >
              Skip
              <ArrowRight />
            </button>
          )}
        </div>

        {/* Loading overlay */}
        {!isVideoLoaded && (
          <div className="bg-opacity-40 absolute inset-0 flex items-center justify-center bg-black">
            <div className="bg-opacity-80 max-w-xs rounded-lg bg-black p-6 text-center">
              <h2 className="mb-3 text-lg font-bold text-white">Tunggu sebentar ya...</h2>
              <p className="mb-4 text-sm text-white">Memuat video pengenalan...</p>
              <div className="mb-4 h-1 w-full overflow-hidden rounded-full bg-neutral-300">
                <div className="h-full w-1/3 animate-pulse bg-purple-600"></div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom UI*/}
      {/* <div className="mt-4 text-center">
        <button
          onClick={onSkip}
          className="rounded-lg bg-blue-500 px-6 py-3 font-medium text-white transition-colors hover:bg-blue-600"
        >
          Lewati Video
        </button>
      </div> */}
      <Image
        src="/2025/porsenigama/assets/klasemen/petir-ungu-kanan.svg"
        alt="decoration"
        width={400}
        height={200}
        className="absolute right-0 object-contain"
      />
      <Image
        src="/2025/porsenigama/assets/klasemen/petir-ungu-kiri.svg"
        alt="decoration"
        width={400}
        height={200}
        className="absolute left-0 object-contain"
      />
    </div>
  );
};

VideoPlayer.propTypes = {
  onVideoEnd: PropTypes.func.isRequired,
  onSkip: PropTypes.func.isRequired,
};

export default VideoPlayer;
