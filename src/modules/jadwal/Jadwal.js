"use client";

import DefaultLayout from "@/components/Layout/DefaultLayout";
import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { Button } from "@/components/Layout/Button";
import { ChevronRight, ChevronLeft } from "lucide-react";
import {
  H3K,
  H4K,
  H5K,
  H6K,
  H7K,
  H5G,
  H6G,
  H7G,
  B1G,
  B2G,
  B3G,
} from "@/components/Element/Typography";
import CardSeremoni from "./components/CardSeremoni";
import CardPertandingan from "./components/CardPertandingan";
import CardJadwal from "./components/CardJadwal";
import { NavbarResolver } from "@/components/Element/navbar/NavbarResolver";
import { motion, AnimatePresence } from "framer-motion";

const Jadwal = () => {
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedFullDate, setSelectedFullDate] = useState(null); // Track the actual selected date
  const [currentWeek, setCurrentWeek] = useState(0);
  const [direction, setDirection] = useState(0); // For animation direction

  const basePath = process.env.NEXT_PUBLIC_BASE_PATH;

  const generateWeekDays = (weekOffset = 0) => {
    const days = [];
    const today = new Date();
    const startOfWeek = new Date(today);
    const dayOfWeek = today.getDay(); // 0 (Minggu) to 6 (Sabtu)
    const daysToMonday = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
    startOfWeek.setDate(today.getDate() + daysToMonday + weekOffset * 7);

    for (let i = 0; i < 7; i++) {
      const date = new Date(startOfWeek);
      date.setDate(startOfWeek.getDate() + i);
      days.push({
        day: date.toLocaleDateString("id-ID", { weekday: "long" }),
        date: date.getDate().toString().padStart(2, "0"),
        month: date.toLocaleDateString("id-ID", { month: "long" }),
        monthShort: date.toLocaleDateString("id-ID", { month: "short" }).replace(".", ""),
        year: date.getFullYear().toString(),
        fullDate: date,
        dateKey: `${date.getDate().toString().padStart(2, "0")}-${date.toLocaleDateString("id-ID", { month: "long" })}-${date.getFullYear()}`,
      });
    }
    return days;
  };

  // Check if we can navigate to next week (allow navigation up to current week)
  const canNavigateToNextWeek = () => {
    return currentWeek < 0; // Only allow if we're in past weeks to go forward
  };

  const weekDays = generateWeekDays(currentWeek);

  useEffect(() => {
    // Initialize or when component mounts
    if (selectedDate === null && selectedFullDate === null) {
      const today = new Date();
      const todayIndex = weekDays.findIndex((day) => {
        const dayDate = new Date(day.fullDate);
        return dayDate.toDateString() === today.toDateString();
      });

      // If current week (currentWeek === 0) contains today, select today
      if (currentWeek === 0 && todayIndex >= 0) {
        setSelectedDate(todayIndex);
        setSelectedFullDate(weekDays[todayIndex].fullDate);
      } else {
        // Default to first day of week
        setSelectedDate(0);
        setSelectedFullDate(weekDays[0].fullDate);
      }
    } else if (selectedFullDate !== null) {
      // When week changes, try to find the same date in current week
      const sameeDateIndex = weekDays.findIndex((day) => {
        const dayDate = new Date(day.fullDate);
        const selectedDateObj = new Date(selectedFullDate);
        return dayDate.toDateString() === selectedDateObj.toDateString();
      });

      if (sameeDateIndex >= 0) {
        // Same date exists in current week, select it
        setSelectedDate(sameeDateIndex);
      } else {
        // Same date doesn't exist, keep the selectedDate as it was but don't change selectedFullDate
        // This way the button stays "active" visually but shows the actual date from selectedFullDate
      }
    }
  }, [weekDays, currentWeek, selectedDate, selectedFullDate]);

  // Use selectedFullDate to create selectedDayInfo
  const selectedDayInfo = selectedFullDate
    ? {
        day: new Date(selectedFullDate).toLocaleDateString("id-ID", { weekday: "long" }),
        date: new Date(selectedFullDate).getDate().toString().padStart(2, "0"),
        month: new Date(selectedFullDate).toLocaleDateString("id-ID", { month: "long" }),
        year: new Date(selectedFullDate).getFullYear().toString(),
        fullDate: selectedFullDate,
      }
    : null;

  const handlePrevWeek = () => {
    setDirection(-1);
    setCurrentWeek((prev) => prev - 1);
  };

  const handleNextWeek = () => {
    if (canNavigateToNextWeek()) {
      setDirection(1);
      setCurrentWeek((prev) => prev + 1);
    }
  };

  const handleAnimationComplete = () => {
    setTimeout(() => {
      setDirection(0);
    }, 50);
  };

  const handleDateSelect = (index) => {
    setSelectedDate(index);
    setSelectedFullDate(weekDays[index].fullDate);
  };

  return (
    <DefaultLayout
      className="relative overflow-hidden bg-neutral-100"
      decoration={
        <>
          <Image
            className="pointer-events-none absolute top-[-2rem] left-[0rem] h-[20rem] w-[20rem] md:left-[-8rem] md:h-[20rem] md:w-[40rem] lg:top-[-2.5rem] lg:left-[0rem] lg:h-[40rem] lg:w-[40rem]"
            src={`${basePath}/assets/jadwal/petir.svg`}
            width={1000}
            height={1000}
            alt="petir"
          />
          <Image
            className="pointer-events-none absolute bottom-[-6rem] left-[-5rem] h-[15rem] w-[15rem] md:bottom-[-16rem] md:left-[-12rem] md:h-[35rem] md:w-[35rem] lg:bottom-[-24rem] lg:left-[-17.5rem] lg:h-[40rem] lg:w-[40rem] xl:h-[50rem] xl:w-[50rem]"
            src={`${basePath}/assets/jadwal/pelukis.svg`}
            width={400}
            height={400}
            alt="pelukis"
          />
          <Image
            className="pointer-events-none absolute right-[-4rem] bottom-[27.5rem] h-[10rem] w-[10rem] md:right-[-4rem] md:bottom-[33rem] md:h-[15rem] md:w-[15rem] lg:top-[30rem] lg:h-[22.5rem] lg:w-[22.5rem] xl:top-[26rem] xl:h-[25rem] xl:w-[25rem]"
            src={`${basePath}/assets/jadwal/sleding.svg`}
            width={400}
            height={400}
            alt="sleding"
          />
          <Image
            className="pointer-events-none absolute bottom-[-0.4rem] left-1/2 z-20 w-[40rem] -translate-x-1/2"
            src="/2025/porsenigama/assets/jadwal/gor-ungu.webp"
            alt="gor pancasila"
            width={1000}
            height={1000}
          />
        </>
      }
    >
      <NavbarResolver />
      <div className="z-10">
        {/* Main container */}
        <div className="flex flex-col md:flex-row md:pb-[5rem] lg:pb-[3rem]">
          {/* Left section - Jadwal Harian */}
          <div className="relative mb-[4vw] w-full md:mb-0 md:w-[70%]">
            <div className="shadow-offset-purple flex h-full flex-col border border-neutral-300 bg-neutral-100 p-[4vw] md:h-[47rem] lg:min-h-[54rem] lg:p-[2vw] xl:min-h-[55.5rem]">
              <div className="flex flex-row justify-between">
                <H5K className="text-center text-[20px] text-neutral-950 md:text-[28px] lg:mb-[2vw] lg:text-[28px] xl:text-4xl">
                  <span className="block">JADWAL HARIAN</span>
                </H5K>

                <div className="flex items-center justify-center lg:mb-[2vw]">
                  <H6K className="text-neutral-1000 text-[16px] lg:text-[24px]">
                    {selectedFullDate !== null
                      ? `${new Date(selectedFullDate).getDate().toString().padStart(2, "0")} ${new Date(selectedFullDate).toLocaleDateString("id-ID", { month: "long" })} ${new Date(selectedFullDate).getFullYear()}`
                      : null}
                  </H6K>
                </div>
              </div>
              <hr className="border-neutral-1000 mt-[2vw] mb-[2vw] border-t lg:-mt-[1vw] lg:mb-[1.5vw]" />
              {/* Date navigation */}
              <div className="mb-[4vw] lg:mb-[2vw]">
                {/* Desktop Navigation */}
                <div className="hidden items-center gap-[0.5vw] md:flex">
                  <Button
                    onClick={handlePrevWeek}
                    className="flex-shrink-0 bg-purple-700 p-[0.5vw] text-white hover:bg-purple-600"
                  >
                    <ChevronLeft className="h-[1.2vw] w-[1.2vw]" />
                  </Button>

                  <div className="relative min-w-0 flex-1 overflow-hidden">
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.div
                        key={currentWeek}
                        initial={{ x: direction > 0 ? "100%" : direction < 0 ? "-100%" : 0 }}
                        animate={{ x: 0 }}
                        exit={{ x: direction > 0 ? "-100%" : direction < 0 ? "100%" : 0 }}
                        transition={{
                          type: "spring",
                          stiffness: 400,
                          damping: 40,
                          duration: 0.5,
                        }}
                        onAnimationComplete={handleAnimationComplete}
                        className="grid w-full grid-cols-7 gap-[0.5vw]"
                      >
                        {weekDays.map((day, index) => {
                          // Check if this day matches the selectedFullDate
                          const isSelected =
                            selectedFullDate &&
                            new Date(day.fullDate).toDateString() ===
                              new Date(selectedFullDate).toDateString();

                          return (
                            <button
                              key={`${day.dateKey}-${index}`}
                              type="button"
                              onClick={() => handleDateSelect(index)}
                              className={`cursor-pointer px-[0.5vw] py-[1vw] text-center ${
                                isSelected
                                  ? "bg-purple-800 text-white shadow-lg"
                                  : "bg-bright-yellow-100 text-neutral-1000 hover:shadow-md"
                              }`}
                            >
                              <H7G className="truncate text-[10px] lg:text-[14px] xl:text-[16px]">
                                {day.day}
                              </H7G>
                              <H5G className="text-[16px] lg:text-[22px] xl:text-[24px]">
                                {day.date}
                              </H5G>
                              <H7G className="truncate text-[10px] lg:text-[14px] xl:text-[16px]">
                                {day.monthShort || day.month}
                              </H7G>
                            </button>
                          );
                        })}
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  <Button
                    onClick={handleNextWeek}
                    disabled={!canNavigateToNextWeek()}
                    className={`flex-shrink-0 p-[0.5vw] text-neutral-100 ${
                      canNavigateToNextWeek()
                        ? "bg-purple-700 hover:bg-purple-600"
                        : "!cursor-not-allowed !border-none bg-neutral-500 hover:!bg-neutral-500 active:!bg-neutral-500 active:!shadow-none"
                    }`}
                  >
                    <ChevronRight className="h-[1.2vw] w-[1.2vw]" />
                  </Button>
                </div>

                {/* Mobile Navigation */}
                <div className="block md:hidden">
                  <div className="scrollbar-hide overflow-x-auto">
                    <div className="flex gap-[2vw] pb-2">
                      {weekDays.map((day, index) => {
                        // Check if this day matches the selectedFullDate
                        const isSelected =
                          selectedFullDate &&
                          new Date(day.fullDate).toDateString() ===
                            new Date(selectedFullDate).toDateString();

                        return (
                          <button
                            key={`${day.dateKey}-${index}`}
                            type="button"
                            onClick={() => handleDateSelect(index)}
                            className={`w-[18vw] min-w-[18vw] flex-shrink-0 cursor-pointer px-[2vw] py-[2vw] text-center ${
                              isSelected
                                ? "bg-purple-800 text-white shadow-lg"
                                : "bg-bright-yellow-100 text-neutral-1000 hover:shadow-md"
                            }`}
                          >
                            <div className="font-geologica-regular xs:leading-[24px] text-[3vw] leading-[5.5vw] sm:text-[1rem]">
                              {day.day}
                            </div>
                            <div className="font-geologica-bold xs:leading-[36px] text-[4vw] leading-[5.5vw] sm:text-[1.7rem]">
                              {day.date}
                            </div>
                            <div className="font-geologica-regular xs:leading-[24px] text-[3vw] leading-[5.5vw] sm:text-[1rem]">
                              {day.monthShort || day.month}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Mobile Pagination*/}
                  <div className="mt-2 flex items-center justify-between gap-2">
                    <Button
                      onClick={handlePrevWeek}
                      className="flex items-center justify-center bg-purple-700 p-2 text-neutral-100"
                      aria-label="Tanggal sebelumnya"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </Button>

                    <div className="flex gap-1">
                      {weekDays.map((_, index) => {
                        const isActive =
                          selectedFullDate &&
                          new Date(weekDays[index].fullDate).toDateString() ===
                            new Date(selectedFullDate).toDateString();
                        return (
                          <div
                            key={index}
                            className={`h-1 w-1 rounded-full ${
                              isActive ? "bg-purple-800" : "bg-gray-300"
                            }`}
                          />
                        );
                      })}
                    </div>

                    <Button
                      onClick={handleNextWeek}
                      disabled={!canNavigateToNextWeek()}
                      className={`flex items-center justify-center p-2 ${
                        canNavigateToNextWeek()
                          ? "bg-purple-700 text-white"
                          : "!cursor-not-allowed !border-none bg-neutral-500 text-neutral-100 hover:!bg-neutral-500 active:!bg-neutral-500 active:!shadow-none"
                      }`}
                      aria-label="Tanggal berikutnya"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>

              {/* Jadwal content */}
              <div className="scrollbar-hide flex-1 overflow-x-auto">
                <CardJadwal
                  jadwalData={null} // Let CardJadwal fetch from Strapi
                  basePath={basePath}
                  filterDay={selectedDayInfo?.day}
                  filterDate={selectedDayInfo?.date}
                  filterMonth={selectedDayInfo?.month}
                  filterYear={selectedDayInfo?.year}
                />
              </div>
            </div>
          </div>

          {/* Right section - Seremoni & Jadwal Pertandingan */}
          <div className="flex w-full flex-col md:w-[30%] lg:gap-0">
            <CardSeremoni />
            <CardPertandingan />
          </div>
        </div>
      </div>
    </DefaultLayout>
  );
};

export default Jadwal;
