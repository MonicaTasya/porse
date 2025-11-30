import React from "react";
import PropTypes from "prop-types";

const ScheduleItem = ({ item }) => {
  const { waktu, tanggal, nama, lokasi } = item;

  return (
    <div className="bg-bright-yellow-100 rounded-md border border-neutral-200 p-4">
      <div className="mb-2 text-xs text-neutral-900">
        {waktu} | {tanggal}
      </div>
      <hr className="my-3 border-t-2 border-neutral-900/80" />
      <div className="text-lg font-bold">{nama}</div>
      <div className="text-sm text-neutral-900">{lokasi}</div>
    </div>
  );
};

ScheduleItem.propTypes = {
  item: PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    waktu: PropTypes.string,
    tanggal: PropTypes.string,
    nama: PropTypes.string,
    lokasi: PropTypes.string,
  }).isRequired,
};

export default ScheduleItem;
