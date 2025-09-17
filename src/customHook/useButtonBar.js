'use client';
import { useState, useEffect, useRef } from "react";

const useButtonBar = (buttons = []) => {
  const [buttonClick, setButtonClick] = useState(0);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const scrollRef = useRef(null);

  const checkScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setCanScrollLeft(scrollLeft > 5);
      setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 5);
    }
  };

  useEffect(() => {
    checkScroll();
    const el = scrollRef.current;
    if (el) el.addEventListener("scroll", checkScroll);
    return () => el?.removeEventListener("scroll", checkScroll);
  }, []);

  const handleClick = (i) => {
    setButtonClick(i);
  };

  const scroll = (dir) => {
    if (!scrollRef.current) return;

    const container = scrollRef.current;
    const scrollAmount = container.clientWidth * 0.7; 
    const newScrollPos = dir === "left"
      ? container.scrollLeft - scrollAmount
      : container.scrollLeft + scrollAmount;

    container.scrollTo({
      left: newScrollPos,
      behavior: "smooth",
    });
  };

  return { buttonClick, canScrollLeft, canScrollRight, scrollRef, handleClick, scroll, buttons };
};

export default useButtonBar;
