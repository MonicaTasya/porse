"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/Layout/Button";

const BackButton = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const from = searchParams.get("from");

  const handleBack = () => {
    // If user came from klasemen, redirect to klasemen page
    if (from === "klasemen") {
      router.push("/klasemen");
    } else {
      // Otherwise, go to kontingen list page
      router.push("/kontingen");
    }
  };

  return (
    <Button variant="blue" size="sm" onClick={handleBack}>
      <ArrowLeft className="h-4 w-4" />
      <span className="ml-2 text-sm">Kembali</span>
    </Button>
  );
};

export default BackButton;
