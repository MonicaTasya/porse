"use client";

import { useState } from "react";
import PropTypes from "prop-types";
import Image from "next/image";
import Link from "next/link";
import { B2G } from "@/components/Element/Typography";
import { Button } from "@/components/Layout/Button";
import { ArrowLeft } from "lucide-react";

const UserInfoForm = ({ onSubmit, onBack, initialData = {} }) => {
  const [formData, setFormData] = useState({
    name: initialData.name || "",
    niu: initialData.niu || "",
    faculty: initialData.faculty || "",
  });

  const [errors, setErrors] = useState({});

  const faculties = [
    "Psikologi",
    "Teknik",
    "Hukum",
    "Ilmu Budaya",
    "Ekonomika dan Bisnis",
    "Kedokteran, Kesehatan Masyarakat, dan Keperawatan",
    "Matematika dan Ilmu Pengetahuan Alam",
    "Pertanian",
    "Kehutanan",
    "Kedokteran Hewan",
    "Kedokteran Gigi",
    "Ilmu Sosial dan Ilmu Politik",
    "Peternakan",
    "Teknologi Pertanian",
    "Sekolah Vokasi",
    "Geografi",
    "Filsafat",
    "Farmasi",
    "Biologi",
    "Pascasarjana",
  ];

  const handleInputChange = (field, value) => {
    if (field === "name") {
      if (value.split(" ").length > 5) {
        setErrors((prev) => ({ ...prev, [field]: "Nama tidak boleh lebih dari 5 kata" }));
      } else {
        setErrors((prev) => ({ ...prev, [field]: "" }));
      }
    }
    if (field === "niu") {
      const numericValue = value.replace(/\D/g, "").slice(0, 6);
      setFormData((prev) => ({ ...prev, [field]: numericValue }));
    } else {
      setFormData((prev) => ({ ...prev, [field]: value }));
    }
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Nama wajib diisi";
    } else if (formData.name.length > 5) {
      newErrors.name = "Nama tidak boleh lebih dari 5 kata";
    }

    if (!formData.niu.trim()) {
      newErrors.niu = "NIU wajib diisi";
    } else if (formData.niu.length !== 6) {
      newErrors.niu = "NIU harus 6 digit";
    }

    if (!formData.faculty) {
      newErrors.faculty = "Fakultas wajib dipilih";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit(formData);
    }
  };

  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-neutral-100">
      <div className="relative z-5 mx-auto flex aspect-[9/16] h-screen flex-col items-center justify-center overflow-hidden bg-white px-4 shadow-2xl">
        <div className="shadow-offset-purple w-full max-w-md border-[1.5px] bg-white p-8">
          <h2 className="mb-6 text-center text-2xl font-bold text-gray-800">Informasi Pemain</h2>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {/* Input nama */}
            <div>
              <label htmlFor="name" className="mb-2 block text-sm font-medium text-black">
                Nama (Maksimal 5 huruf)
              </label>
              <input
                type="text"
                id="name"
                value={formData.name}
                onChange={(e) => handleInputChange("name", e.target.value)}
                className={`bg-bright-yellow-100 w-full rounded-lg border px-3 py-2 text-black focus:ring-2 focus:outline-none ${
                  errors.name
                    ? "border-red-500 focus:ring-red-500"
                    : "border-gray-300 focus:ring-blue-500"
                }`}
                placeholder="Masukkan nama lengkap"
              />
              {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name}</p>}
            </div>

            {/* Input NIU */}
            <div>
              <label htmlFor="niu" className="mb-2 block text-sm font-medium text-black">
                NIU (6 digit)
              </label>
              <input
                type="text"
                id="niu"
                value={formData.niu}
                onChange={(e) => handleInputChange("niu", e.target.value)}
                className={`bg-bright-yellow-100 w-full rounded-lg border px-3 py-2 text-black focus:ring-2 focus:outline-none ${
                  errors.niu
                    ? "border-red-500 focus:ring-red-500"
                    : "border-gray-300 focus:ring-blue-500"
                }`}
                placeholder="123456"
                maxLength={6}
              />
              {errors.niu && <p className="mt-1 text-sm text-red-500">{errors.niu}</p>}
            </div>

            {/* Input Fakultas */}
            <div>
              <label htmlFor="faculty" className="mb-2 block text-sm font-medium text-black">
                Fakultas
              </label>
              <select
                id="faculty"
                value={formData.faculty}
                onChange={(e) => handleInputChange("faculty", e.target.value)}
                className={`bg-bright-yellow-100 w-full rounded-lg border px-3 py-2 text-black focus:ring-2 focus:outline-none ${
                  errors.faculty
                    ? "border-red-500 focus:ring-red-500"
                    : "border-gray-300 focus:ring-blue-500"
                }`}
              >
                <option value="">Pilih Fakultas</option>
                {faculties.map((faculty) => (
                  <option key={faculty} value={faculty}>
                    {faculty}
                  </option>
                ))}
              </select>
              {errors.faculty && <p className="mt-1 text-sm text-red-500">{errors.faculty}</p>}
            </div>

            <div className="flex w-full gap-4">
              <button
                onClick={onBack}
                type="submit"
                className="hover:bg-purple-1000 flex w-1/2 transform cursor-pointer flex-row items-center justify-center gap-2 rounded-lg bg-purple-700 px-8 py-[10px] text-[14px] font-bold text-white shadow-lg transition-all duration-300 hover:scale-102 md:text-[16px]"
              >
                <ArrowLeft />
                Kembali
              </button>
              <button
                type="submit"
                className="hover:bg-purple-1000 flex w-1/2 transform cursor-pointer flex-row items-center justify-center gap-2 rounded-lg bg-purple-700 px-8 py-[10px] text-[14px] font-bold text-white shadow-lg transition-all duration-300 hover:scale-102 md:text-[16px]"
              >
                Mulai
              </button>
            </div>
          </form>
        </div>
        <Image
          src="/2025/porsenigama/assets/permainan/player/ps-still.webp"
          alt="background"
          width={120}
          height={100}
          className="absolute -bottom-20 -left-5 object-contain"
        />
        <Image
          src="/2025/porsenigama/assets/permainan/player/pa-still.webp"
          alt="background"
          width={120}
          height={100}
          className="absolute -right-5 -bottom-20 object-contain"
        />
        <Image
          src="/2025/porsenigama/assets/beranda/galeri/fotografer-porsenigama.svg"
          alt="decoration"
          width={150}
          height={200}
          className="absolute top-0 right-0 object-contain"
        />
      </div>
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

UserInfoForm.propTypes = {
  onSubmit: PropTypes.func.isRequired,
  onBack: PropTypes.func.isRequired,
  initialData: PropTypes.shape({
    name: PropTypes.string,
    niu: PropTypes.string,
    faculty: PropTypes.string,
  }),
};

export default UserInfoForm;
