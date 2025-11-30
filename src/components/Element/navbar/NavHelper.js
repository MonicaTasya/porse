import Link from "next/link";
import { FaRegBell } from "react-icons/fa";
import { IoGameControllerOutline, IoChevronForward } from "react-icons/io5";
import { cn } from "../../../utils/helpers/cn";
import { normalizePath } from "../../../utils/helpers/normalizePath";
import { memo } from "react";
import PropTypes from "prop-types";
import { NotificationButton } from "./NotificationButton";

export const navItems = [
  { href: "/klasemen", label: "Klasemen", type: ["underline"] },
  { href: "/jadwal", label: "Jadwal", type: ["underline"] },
  { href: "/kontingen", label: "Kontingen", type: ["underline"] },
  { href: "/cabang-lomba", label: "Cabang Lomba", type: ["underline"] },
  { href: "/galeri", label: "Galeri", type: ["underline"] },
  { href: "/faq", label: "FAQ", type: ["underline"] },
  { href: "/notifikasi", label: "Aktifkan Notifikasi", type: ["blue", "notifikasi"] },
  {
    href: "/permainan",
    label: "Permainan",
    type: ["permainan", "blue"],
  },
];

const navItemsType = {
  base: "rounded-[0.5rem] w-full lg:px-[0.9vw] lg:py-[0.7vw] xl:px-3.5 xl:py-2 max-2xl:max-h-9 flex text-[3.5vw] xxs:text-[3.3vw] xs:text-[3vw] sm:text-[2.3vw] md:text-[1.8vw] lg:text-[1.3vw] xl:text-[1.1vw] 2xl:text-[1.1rem] whitespace-nowrap transition-all duration-300 group max-lg:justify-between max-lg:items-center max-lg:text-left max-lg:px-4 max-lg:py-3 lg:justify-center lg:text-center",
  underline:
    "relative inline-block lg:!mr-2 lg:!px-0 hover:font-semibold lg:hover:scale-105 max-lg:flex max-lg:justify-between max-lg:items-center max-lg:w-full max-lg:px-0",
  blue: "text-neutral-100 relative bg-light-blue-800 max-lg:py-4 max-lg:px-4 hover:bg-light-blue-900 max-lg:justify-center",
  permainan: "flex items-center max-md:py-2 justify-center",
  bellIcon:
    "flex-none self-center lg:mt-0 max-lg:mr-2 block w-[0.9rem] sm:w-[1.1rem] lg:w-[1.1rem] lg:pt-0.5 2xl:w-[1.3rem] h-auto",
  slackIcon:
    "h-auto lg:h-full w-[1.2rem] mr-2 sm:w-[1.3rem] lg:w-[1.7vw] xl:w-[1.3rem] 2xl:w-[1.5rem]",
  activeUnderline: "absolute bottom-0 left-0 h-0.5 lg:block hidden w-full bg-black",
};

function isActiveClass(item, isActive) {
  const types = Array.isArray(item.type) ? item.type : [item.type];

  const activeClasses = {
    underline: "font-bold",
  };

  for (const type of types) {
    if (activeClasses[type] && isActive) {
      return activeClasses[type];
    }
  }

  return "";
}

export const RenderNavItem = memo(({ item, index, hasNotification, pathname, onNavigate }) => {
  const isActive = normalizePath(pathname).includes(normalizePath(item.href));
  const types = Array.isArray(item.type) ? item.type : [item.type];
  const typeClasses = types.map((type) => navItemsType[type] || "").join(" ");
  const combinedClass = cn(navItemsType.base, typeClasses, isActiveClass(item, isActive));

  if (types.includes("notifikasi")) {
    return <NotificationButton className={cn(combinedClass, "font-geologica-regular")} />;
  }

  return (
    <Link
      key={index}
      href={item.href}
      target={"_self"}
      aria-label={item.label}
      className={cn(combinedClass, "font-geologica-regular")}
      onNavigate={onNavigate}
    >
      {types.includes("permainan") ? (
        <>
          <IoGameControllerOutline className={navItemsType.slackIcon} />
          <span>{item.label}</span>
        </>
      ) : types.includes("underline") ? (
        <span className={cn(navItemsType.underline)}>
          <span>{item.label}</span>
          <IoChevronForward
            className="font w-[1rem] text-neutral-950 sm:w-[1.5rem] lg:hidden"
            size={20}
          />
          {isActive && <span className={navItemsType.activeUnderline}></span>}
        </span>
      ) : (
        item.label
      )}
    </Link>
  );
});

RenderNavItem.displayName = "RenderNavItem";

RenderNavItem.propTypes = {
  item: PropTypes.shape({
    href: PropTypes.string.isRequired,
    label: PropTypes.string.isRequired,
    type: PropTypes.oneOfType([PropTypes.string, PropTypes.arrayOf(PropTypes.string)]),
  }).isRequired,
  index: PropTypes.number.isRequired,
  hasNotification: PropTypes.bool.isRequired,
  pathname: PropTypes.string.isRequired,
  onNavigate: PropTypes.func.isRequired,
};
