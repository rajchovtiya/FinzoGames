import Button from "@/commponats/Button";
import Game from "@/commponats/Game";
import Image from "next/image";

export default function Home() {
  return (
    <div className="padding border-t border-[#003250] mt-3">
      <Button />
      <Game />
    </div>
  );
}
