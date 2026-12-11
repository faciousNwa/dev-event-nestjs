"use client";
const ExploreBtn = () => {
  return (
    <div className="mt-7 flex justify-center">
      <button
        type="button"
        id="explore-btn"
        className="mt-7 mx auto"
        onClick={() => console.log("click")}
      >
        <a href="#events"> Explore Events </a>
        <img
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
