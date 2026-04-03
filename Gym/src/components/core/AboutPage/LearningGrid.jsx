import React from "react";
import HighlightText from "../../../components/core/HomePage/HighlightText";
import CTAButton from "../../../components/core/HomePage/Button";

const LearningGridArray = [
  {
    order: -1,
    heading: "Transform Your Fitness Journey",
    highlightText: "Anywhere, Anytime",
    description:
      "FitNation helps you achieve your fitness goals with flexible programs, expert guidance, and a supportive community—whether you're at home, the gym, or on the move.",
    BtnText: "Start Now",
    BtnLink: "/",
  },
  {
    order: 1,
    heading: "Tailored Workout Plans",
    description:
      "Save time with goal-based workout routines designed by certified trainers to match your fitness level and lifestyle.",
  },
  {
    order: 2,
    heading: "Effective Training Methods",
    description:
      "We combine strength, cardio, flexibility, and recovery in our programs for well-rounded fitness progress.",
  },
  {
    order: 3,
    heading: "Progress Tracking",
    description:
      "Monitor your strength, endurance, and body transformation with built-in progress tools and personalized insights.",
  },
  {
    order: 4,
    heading: `Performance Ratings`,
    description:
      "Track your workout intensity, consistency, and results with our smart auto-rating system that keeps you motivated.",
  },
  {
    order: 5,
    heading: "Train Like a Pro",
    description:
      "Access resources used by athletes—HIIT, strength training, mobility sessions, and recovery plans—all in one place.",
  },
];

const LearningGrid = () => {
  return (
    <div className="grid mx-auto w-[350px] xl:w-fit grid-cols-1 xl:grid-cols-4 mb-12">
      {LearningGridArray.map((card, i) => {
        return (
          <div
            key={i}
            className={`${i === 0 && "xl:col-span-2 xl:h-[294px]"}  ${
              card.order % 2 === 1
                ? "bg-richblack-700 h-[294px]"
                : card.order % 2 === 0
                ? "bg-richblack-800 h-[294px]"
                : "bg-transparent"
            } ${card.order === 3 && "xl:col-start-2"}  `}
          >
            {card.order < 0 ? (
              <div className="xl:w-[90%] flex flex-col gap-3 pb-10 xl:pb-0">
                <div className="text-4xl font-semibold ">
                  {card.heading}
                  <HighlightText text={card.highlightText} />
                </div>
                <p className="text-richblack-300 font-medium">
                  {card.description}
                </p>

                <div className="w-fit mt-2">
                  <CTAButton active={true} linkto={card.BtnLink}>
                    {card.BtnText}
                  </CTAButton>
                </div>
              </div>
            ) : (
              <div className="p-8 flex flex-col gap-8">
                <h1 className="text-richblack-5 text-lg">{card.heading}</h1>

                <p className="text-richblack-300 font-medium">
                  {card.description}
                </p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default LearningGrid;
