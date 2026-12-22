"use client";
import Image from "next/image";
import posthog from "posthog-js";

const ExploreBtn = () => {
  return (
    <div className="mt-7 flex justify-center">
      <button
        type="button"
        id="explore-btn"
        className="mt-7 mx auto"
        onClick={() => {
          console.log("click");
          posthog.capture("explore_events_clicked");
        }}
      >
        <a href="#events"> Explore Events </a>
        <Image
          src="/icons/arrow-down.svg"
          alt="arrow-down"
          width={24}
          height={24}
          className="ml-2"
        />
      </button>
    </div>
  );
};

export default ExploreBtn;
