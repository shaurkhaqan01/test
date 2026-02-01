import { ReactNode } from "react";

interface DashboardCardProps {
  value: number;
  text: string;
  icon: ReactNode;
  maxValue?: string;
}
const DashboardCard = ({ value, text, icon, maxValue }: DashboardCardProps) => {
  return (
    <div className="w-full p-6 bg-green-950/0 rounded-xl outline outline-2 outline-offset-[-1px] outline-lime-400/20 backdrop-blur-xl inline-flex flex-col justify-start items-start gap-5">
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
        <div className="text-center justify-start text-lime-400 text-4xl font-extrabold  [text-shadow:_0px_-1px_33px_rgb(171_255_47_/_0.50)]">
          {`${String(value).padStart(2, "0")} ${
            maxValue ? "/ " + maxValue : ""
          }`}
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

export default DashboardCard;
