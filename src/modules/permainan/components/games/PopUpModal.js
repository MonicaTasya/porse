import { Button } from "@/components/Layout/Button";
import Link from "next/link";
import PropTypes from "prop-types";
import { useGame } from "../../utils/gameContext";

const PopUpModal = ({ message, state, onClose }) => {
  const { forceSave } = useGame();
  const href = "/permainan/leaderboard";

  const handleGameEnd = () => {
    // Force save before navigation
    forceSave();
    // Small delay to ensure localStorage is written
    setTimeout(() => {
      window.location.href = href;
    }, 100);
  };
  if (state === "start") {
    return (
      <div className="bg-opacity-50 fixed inset-0 z-50 flex items-center justify-center bg-black/20">
        <div className="relative w-full max-w-sm rounded-lg bg-white p-6 text-center shadow-lg">
          <p className="text-neutral-1000 mb-4">{message}</p>
          <div className="flex items-center justify-center">
            <Button
              onClick={onClose}
              className="hover:bg-purple-1000 flex w-fit transform cursor-pointer flex-row items-center justify-center gap-2 rounded-lg bg-purple-700 px-8 py-[10px] text-[14px] font-bold text-white shadow-lg transition-all duration-300 hover:scale-102 sm:text-[16px]"
            >
              Start
            </Button>
          </div>
        </div>
      </div>
    );
  }

  if (state === "lose") {
    return (
      <div className="bg-opacity-50 fixed inset-0 z-50 flex items-center justify-center bg-black/20">
        <div className="relative w-full max-w-sm rounded-lg bg-white p-6 text-center shadow-lg">
          <p className="text-neutral-1000 mb-4">{message}</p>
          <div className="flex items-center justify-center">
            <Link href="/permainan/leaderboard">
              <Button className="hover:bg-purple-1000 flex w-fit transform cursor-pointer flex-row items-center justify-center gap-2 rounded-lg bg-purple-700 px-8 py-[10px] text-[14px] font-bold text-white shadow-lg transition-all duration-300 hover:scale-102 sm:text-[16px]">
                Lihat Papan Peringkat
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }
};

PopUpModal.propTypes = {
  message: PropTypes.string.isRequired,
  state: PropTypes.oneOf(["lose", "start"]).isRequired,
  onClose: PropTypes.func.isRequired,
};

export default PopUpModal;
