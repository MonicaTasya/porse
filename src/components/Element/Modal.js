"use client";

import PropTypes from "prop-types";
import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { cn } from "@/utils/helpers/cn";

export const Modal = ({ children, className = "", isOpen = false, onClose, ...props }) => {
  const [portalRoot, setPortalRoot] = useState(null);

  useEffect(() => {
    const el = document.createElement("div");
    document.body.appendChild(el);
    setPortalRoot(el);

    return () => {
      try {
        document.body.removeChild(el);
      } catch (e) {
        // ignore
      }
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const handleKey = (e) => {
      if (e.key === "Escape" && typeof onClose === "function") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  if (!isOpen || !portalRoot) return null;

  const modal = (
    <>
      {/* Backdrop */}
      <div
        data-aos="fade-in"
        data-aos-duration="300"
        className="fixed inset-0 z-[80] h-screen w-full bg-[#00000085]"
        role="button"
        tabIndex={0}
        onClick={() => {
          if (typeof onClose === "function") onClose();
        }}
        onKeyDown={(e) => {
          if ((e.key === "Enter" || e.key === " ") && typeof onClose === "function") {
            onClose();
          }
        }}
      />

      {/* Modal Container */}
      <div
        className="fixed inset-0 z-[80] flex h-screen w-full items-center justify-center p-4"
        role="dialog"
        aria-modal="true"
      >
        {/* Modal Content */}
        <div
          data-aos="zoom-in"
          data-aos-duration="300"
          className={cn(
            "relative max-h-[90vh] max-w-[90vw] overflow-auto rounded-lg border-2 border-yellow-400 bg-white p-6 shadow-xl",
            className,
          )}
          role="document"
          onPointerDown={(e) => e.stopPropagation()}
          {...props}
        >
          {children}
        </div>
      </div>
    </>
  );

  return createPortal(modal, portalRoot);
};

Modal.propTypes = {
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func,
};
