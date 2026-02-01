import { TrendingDown, TrendingUp } from "lucide-react";
import { ReactNode } from "react";

interface CardProps {
  value: number;
  text: string;
  icon: ReactNode;
  percentChange?: number;
  maxValue?: number;
}
const Card = ({ value, text, icon, maxValue, percentChange }: CardProps) => {
  const isPositive = percentChange ? percentChange > 0 : 0;

  return (
    // <div className="w-full md:w-[250px] lg:w-[250px] flex-shrink p-6 bg-green-950/0 rounded-xl outline-2 outline-offset-[-1px] outline-lime-400/20 backdrop-blur-xl inline-flex flex-col justify-start items-start gap-4">

    <div className="w-full min-w-[240px] flex-1 p-6 bg-green-950/0 rounded-xl outline-2 outline-offset-[-1px] outline-lime-400/20 backdrop-blur-xl inline-flex flex-col justify-start items-start gap-4">
      <div data-size="40" className="relative overflow-hidden">
        <div
          style={{
            width: 40,
            height: 40,
            left: 4,
            top: 4,
            position: "absolute",
          }}
        />
        {icon}
      </div>
      <div className="flex flex-col justify-start items-start gap-2 w-full">
        <div className="flex flex-row justify-center gap-3 items-center">
          <div className="text-center justify-start text-lime-400 text-4xl font-extrabold  [text-shadow:_0px_-1px_33px_rgb(171_255_47_/_0.50)]">
            {`${String(value).padStart(2, "0")} ${
              maxValue ? "/ " + maxValue : ""
            }`}
          </div>
          {percentChange && (
            <div
              className={`flex items-center gap-2  px-2 h-5 rounded-[10] text-sm ${
                isPositive
                  ? "bg-lime-400/20 text-lime-400"
                  : "bg-red-400/20 text-red-400"
              }`}
            >
              <span className="text-xs">{Math.abs(percentChange)}%</span>
              {isPositive ? (
                <TrendingUp size={15} strokeWidth={3} />
              ) : (
                <TrendingDown size={15} strokeWidth={3} />
              )}
            </div>
          )}
        </div>
        <div
          className=" justify-start text-white text-base font-normal
            [text-shadow:_0px_-1px_33px_rgb(26_190_255_/_0.50)] "
          style={{
            width: "100%",
            overflow: "hidden",
            whiteSpace: "nowrap",
            textOverflow: "ellipsis",
          }}
          title={text} // tooltip on hover
        >
          {text}
        </div>
      </div>
    </div>
  );
};

export default Card;
