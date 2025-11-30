"use client";

import PropTypes from "prop-types";
import { useEffect, useState } from "react";
import { ChevronRight } from "lucide-react";
import fetchStrapi from "@/utils/helpers/fetchStrapi";

function HasilLombaList({ items = null, lomba = "" }) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;

    const fetchHasil = async () => {
      if (items && Array.isArray(items)) {
        setData(items);
        return;
      }

      setLoading(true);
      try {
        const res = await fetchStrapi("psg-hasil-lombas");
        const mapped = (res || []).map((r) => r.attributes || r);
        const filtered = mapped.filter((m) => {
          const target = (m.lomba || "").toString().toLowerCase();
          return target === (lomba || "").toString().toLowerCase();
        });
        if (mounted) {
          const normalized = filtered.map((f) => ({
            title: f.jenis || f.title || "",
            juara1: f.juara1 || "",
            juara2: f.juara2 || "",
            juara3: f.juara3 || "",
          }));
          setData(normalized);
        }
      } catch (err) {
        console.error("Error fetching Strapi data:", err);
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    fetchHasil();
    return () => {
      mounted = false;
    };
  }, [items, lomba]);

  return (
    <div className="font-geologica-light max-h-[35rem] overflow-y-auto text-neutral-100">
      {loading ? (
        <div className="bg-light-blue-900 shadow-offset-blue p-4 text-sm">Memuat hasil...</div>
      ) : error ? (
        <div className="bg-light-blue-900 border p-4 text-sm shadow">Gagal memuat data hasil.</div>
      ) : data.length === 0 ? (
        <div className="bg-light-blue-900 shadow-offset-blue mr-3 mb-2 h-full p-4 text-sm">
          Belum ada hasil untuk lomba ini.
        </div>
      ) : (
        <div>
          {data.map((item, idx) => (
            <div key={idx} className="bg-light-blue-900 shadow-offset-blue mr-3 mb-6 p-6">
              <div className="mb-2 text-sm">{item.title}</div>
              <hr className="my-3 border-t-[1px] border-neutral-100/80" />
              <ul className="space-y-2 text-sm">
                <li className="bg-light-blue-1000 flex items-center justify-between p-3">
                  <span>
                    Juara 1 &nbsp; | <strong className="ml-2">{item.juara1}</strong>
                  </span>
                  <ChevronRight />
                </li>
                <li className="bg-light-blue-1000 flex items-center justify-between p-3">
                  <span>
                    Juara 2 &nbsp; | <strong className="ml-2">{item.juara2}</strong>
                  </span>
                  <ChevronRight />
                </li>
                <li className="bg-light-blue-1000 flex items-center justify-between p-3">
                  <span>
                    Juara 3 &nbsp; | <strong className="ml-2">{item.juara3}</strong>
                  </span>
                  <ChevronRight />
                </li>
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

HasilLombaList.propTypes = {
  title: PropTypes.string,
  items: PropTypes.arrayOf(
    PropTypes.shape({
      title: PropTypes.string,
      juara1: PropTypes.string,
      juara2: PropTypes.string,
      juara3: PropTypes.string,
    }),
  ),
  lomba: PropTypes.string,
};

export default HasilLombaList;
