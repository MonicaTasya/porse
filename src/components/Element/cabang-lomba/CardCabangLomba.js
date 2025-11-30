import PropTypes from "prop-types";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/utils/helpers/cn";
import { H4K, H6K, B1G } from "@/components/Element/Typography";
import { ArrowUpRight } from "lucide-react";
import { useTailwindBreakpoint } from "@/utils/hooks/useTailwindBreakpoint";

const CardCabangLomba = ({
  image,
  title,
  description,
  type,
  slug,
  className,
  index = 0,
  ...props
}) => {
  const { isSm } = useTailwindBreakpoint();
  return (
    <Link
      href={`/cabang-lomba/${slug}`}
      onClick={() => {
        if (typeof window !== "undefined") {
          try {
            sessionStorage.setItem("cabang-lomba-scroll", String(window.scrollY || 0));
          } catch (e) {}
        }
      }}
      className={cn(
        "group bg-bright-yellow-100 block w-full transform overflow-hidden shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl",
        className,
      )}
      {...props}
    >
      <div className="flex min-h-[7rem] w-full text-neutral-950 sm:min-h-[7rem] md:min-h-[7rem] lg:min-h-[8.5rem]">
        {/* Left image block */}
        <div className="relative w-[7rem] flex-shrink-0 sm:min-h-[8.2rem] sm:w-[7.2rem] lg:min-w-[8.2rem]">
          <div className="relative h-full w-full overflow-hidden">
            <Image
              src={image || "/logo-porsenigama.webp"}
              alt={title}
              width={640}
              height={640}
              priority
              className="object-cover"
            />
          </div>
        </div>

        {/* Right content */}
        <div className="flex flex-1 flex-col justify-center gap-2 p-3 pr-4">
          <div className="flex items-start justify-between gap-3">
            <H6K className="xxs:text-[1.3rem] text-[1.2rem] leading-tight tracking-wider uppercase xl:text-[1.4rem]">
              {title}
            </H6K>
            <div className="bg-light-blue-800 group-hover:bg-light-blue-900 flex items-center justify-center rounded-lg p-2 text-white transition-colors duration-300 sm:hidden md:flex">
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </div>
          </div>

          <hr className="my-1 w-full border-t border-neutral-900/20" />

          <div>
            <span className="inline-block rounded-lg border border-neutral-900 bg-transparent px-3 py-2 text-sm font-medium text-neutral-900">
              {type === "olahraga" ? "Olahraga" : "Tangkai Seni"}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
};

CardCabangLomba.propTypes = {
  image: PropTypes.string,
  title: PropTypes.string.isRequired,
  description: PropTypes.string,
  type: PropTypes.oneOf(["olahraga", "seni"]).isRequired,
  slug: PropTypes.string.isRequired,
  className: PropTypes.string,
  index: PropTypes.number,
};

export default CardCabangLomba;
