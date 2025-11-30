import React, { useState, useEffect } from "react";
import PropTypes from "prop-types";
import { Calendar } from "lucide-react";
import { B1G, H6K, H7K, B3G } from "@/components/Element/Typography";
import jadwalData from "@/utils/data/jadwal-pertandingan.json";

const CardPertandingan = ({ competitions = [] }) => {
  const [strapiCompetitions, setStrapiCompetitions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const defaultCompetitions = [
    {
      name: "Belum ada Jadwal Terbaru",
      dateRange: "--",
    },
  ];

  useEffect(() => {
    const loadCompetitions = async () => {
      try {
        setLoading(true);

        // jadwalData is a local JSON file with the Strapi-exported records
        const data = jadwalData || [];

        const transformedData = (data || []).map((item) => {
          const attributes = item.attributes || item;
          return {
            name: attributes.name,
            dateRange: attributes.dateRange || attributes.date_range,
          };
        });

        setStrapiCompetitions(transformedData);
        setError(null);
      } catch (err) {
        console.error("Error loading competitions:", err);
        setError(err);
        setStrapiCompetitions([]);
      } finally {
        setLoading(false);
      }
    };

    loadCompetitions();
  }, []);

  // Priority: props > strapi data > default data
  const competitionsToShow =
    competitions.length > 0
      ? competitions
      : strapiCompetitions.length > 0
        ? strapiCompetitions
        : defaultCompetitions;

  return (
    <div className="-mt-[2vw] bg-transparent py-[2vw] md:pt-[2vw] md:pl-[2vw]">
      <H6K className="text-neutral-1000 mb-[3vw] lg:mb-[1.5vw] lg:whitespace-nowrap xl:text-2xl">
        JADWAL PERTANDINGAN
      </H6K>

      {/* Combined Layout */}
      <div className="mb-[8vw] max-h-full w-full overflow-y-auto pr-0 md:mb-0 md:block md:max-h-[17rem] md:w-[110%] md:pr-4 lg:max-h-[24rem] lg:w-[107%]">
        <div className="scrollbar-hide overflow-x-auto md:overflow-visible">
          <div className="flex gap-[3vw] pb-2 md:flex-col md:gap-0 md:pb-0">
            {competitionsToShow.map((competition, index) => (
              <div
                key={index}
                className="shadow-offset-purple w-[70vw] flex-shrink-0 bg-purple-900 p-4 text-white md:-mr-24 md:mb-3 md:w-full md:flex-shrink lg:p-6"
              >
                <div className="font-geologica-regular text-[15px] leading-[24px] lg:text-[20px] lg:leading-[30px]">
                  {competition.name}
                </div>
                <hr className="my-2 lg:my-3" />
                <div className="mt-1 flex items-center gap-2">
                  <Calendar className="h-[3vw] w-[3vw] md:h-[0.9vw] md:w-[0.9vw]" />
                  <span className="font-geologica-regular text-[12px] leading-[18px]">
                    {competition.dateRange}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

CardPertandingan.propTypes = {
  competitions: PropTypes.arrayOf(
    PropTypes.shape({
      name: PropTypes.string.isRequired,
      dateRange: PropTypes.string.isRequired,
    }),
  ),
};

export default CardPertandingan;
