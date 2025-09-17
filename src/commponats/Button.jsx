'use client';
import { FaChevronLeft } from "react-icons/fa6";
import { FaChevronRight } from "react-icons/fa";
import useButtonBar from "@/customHook/useButtonBar";
import { useRouter, usePathname } from "next/navigation";

const allButtons = [
  'All', 'Action', 'Adventure', 'Arcade', 'Battle', 'Car', 'Cards', 'Care',
  'Puzzle', 'Racing', 'Shooting', 'Simulation', 'Sports', 'Strategy'
];

const ButtonBar = ({ basePath = "" }) => {
  const router = useRouter();
  const pathname = usePathname();

  const { canScrollLeft, canScrollRight, scrollRef, scroll, buttons } = useButtonBar(allButtons);

  const activeBtn = (() => {
    let path = pathname.toLowerCase();
    if (basePath) path = path.replace(basePath.toLowerCase(), "");
    const btn = path.replace("/", "") || "all";
    return allButtons.map(b => b.toLowerCase()).includes(btn) ? btn : "all";
  })();

  const handleCategoryChange = (btn) => {
    const btnLower = btn.toLowerCase();
    const path = btnLower === "all" ? (basePath || "/") : `${basePath}/${btnLower}`;
    router.push(path, { scroll: false });
  };

  return (
    <div className="relative w-[90%] xl:w-[100%] mx-auto py-2">
      {canScrollLeft && (
        <button
          onClick={() => scroll("left")}
          className="absolute top-7 -translate-y-1/2 -left-4 z-10 bg-[#00273D] text-white px-3 py-2 rounded-full shadow-md hover:bg-[#00D4D5] transition"
        >
          <FaChevronLeft />
        </button>
      )}

      {canScrollRight && (
        <button
          onClick={() => scroll("right")}
          className="absolute top-7 -translate-y-1/2 -right-4 z-10 bg-[#00273D] text-white px-3 py-2 rounded-full shadow-md hover:bg-[#00D4D5] transition"
        >
          <FaChevronRight />
        </button>
      )}

      <div
        ref={scrollRef}
        className="flex overflow-x-auto gap-2 sm:gap-3 w-full scroll-smooth noscrollbar"
      >
        {buttons.map((btn, i) => {
          const btnLower = btn.toLowerCase();
          return (
            <button
              key={i}
              className={`flex-shrink-0 relative min-w-[100px] sm:min-w-[110px] h-[40px] rounded-3xl p-[2px] cursor-pointer transition-all duration-300
                ${activeBtn === btnLower
                  ? "bg-gradient-to-r from-[#00D4D5] to-[#0090E8]"
                  : "bg-[#00273D]"}`}
              onClick={() => handleCategoryChange(btn)}
            >
              <span className="flex items-center justify-center w-full h-full rounded-3xl font-semibold text-xs sm:text-sm md:text-base text-white">
                {btn}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default ButtonBar;
