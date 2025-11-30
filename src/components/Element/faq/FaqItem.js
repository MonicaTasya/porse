"use client";

import { useState, useEffect } from "react";
import { X } from "lucide-react";
import { cn } from "@/utils/helpers/cn";
import { B1G, B3G } from "@/components/Element/Typography";
import PropTypes from "prop-types";

const useIsMobile = () => {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);
  return isMobile;
};

const FaqItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);
  const isMobile = useIsMobile();

  const TitleComponent = isMobile ? B3G : B1G;

  return (
    <div className="min-h-[4rem] w-full self-start overflow-hidden border-2 border-purple-700 bg-purple-600 text-white md:min-h-[5rem]">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex min-h-[4rem] w-full items-center justify-between px-4 py-4 text-left transition-opacity hover:opacity-90 md:min-h-[5rem] md:py-3"
      >
        <TitleComponent className="flex-1 pr-4 leading-tight text-white">{question}</TitleComponent>
        <X
          className={cn(
            "h-4 w-4 flex-shrink-0 text-white transition-all duration-300 ease-in-out md:h-5 md:w-5",
            isOpen ? "rotate-0" : "-rotate-45",
          )}
        />
      </button>

      <div
        className={cn(
          "overflow-hidden transition-all duration-300 ease-in-out",
          isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0",
        )}
      >
        <div className="px-4 pt-2 pb-4 md:pt-1">
          <div className="mb-4 border-t border-white md:mb-3"></div>
          <TitleComponent className="leading-relaxed text-white">{answer}</TitleComponent>
        </div>
      </div>
    </div>
  );
};

FaqItem.propTypes = {
  question: PropTypes.string.isRequired,
  answer: PropTypes.string.isRequired,
};

export default FaqItem;
