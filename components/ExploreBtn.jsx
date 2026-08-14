'use client'

import Image from "next/image";

const ExploreBtn = () => {
  return (
    <button className="flex gap-5" onClick={() => console.log("CLICK")}>
      <a href="#events">
        Explore Events
        <Image
          src="/icons/arrow-down.svg"
          alt="arrow-down"
          width={24}
          height={24}
          style={{ width: "auto", height: "auto" }}
        />
      </a>

    </button>
  )
}

export default ExploreBtn;
