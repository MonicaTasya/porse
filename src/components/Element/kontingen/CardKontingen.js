import PropTypes from "prop-types";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/utils/helpers/cn";
import { H6K, B1G } from "@/components/Element/Typography";
import { ArrowUpRight } from "lucide-react";

const CardKontingen = ({
  image,
  title,
  description,
  type,
  slug,
  className,
  index = 0,
  ...props
}) => {
  return (
    <Link
      href={`/kontingen/${slug}`}
      className={cn(
        "group flex w-full transform overflow-hidden bg-neutral-100 shadow-sm transition-all duration-300 hover:scale-105 hover:shadow-md",
        className,
      )}
      onClick={() => {
        try {
          const y = typeof window !== "undefined" ? window.scrollY || window.pageYOffset : 0;
          sessionStorage.setItem("kontingen-scroll", String(y || 0));
        } catch (e) {}
      }}
      {...props}
      aria-label={`Buka detail kontingen ${title}`}
    >
      <div className="flex w-full items-center text-neutral-950">
        {/* Right content */}
        <div className="flex flex-1 flex-col justify-center p-3 pr-4">
          <div className="flex items-start justify-between gap-3">
            <H6K className="text-[1.2rem] leading-tight tracking-wider uppercase md:text-[1.4rem] lg:text-[1.5rem]">
              {title}
            </H6K>
            <div className="bg-light-blue-800 group-hover:bg-light-blue-900 flex items-center justify-center rounded-lg p-2 text-neutral-100 transition-colors duration-300">
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </div>
          </div>

          <hr className="my-1 w-full border-t border-neutral-900/20" />

          <div className="max-h-[4.2rem] overflow-hidden text-sm leading-snug">
            <B1G className="inline-block text-[0.95rem] sm:text-[0.9rem] md:text-[1rem] lg:text-[1.1rem]">
              {description}
            </B1G>
          </div>
        </div>
      </div>
    </Link>
  );
};

CardKontingen.propTypes = {
  image: PropTypes.string,
  title: PropTypes.string.isRequired,
  description: PropTypes.string,
  type: PropTypes.oneOf(["olahraga", "seni"]).isRequired,
  slug: PropTypes.string.isRequired,
  className: PropTypes.string,
  index: PropTypes.number,
};

export default CardKontingen;
