"use client";
import { TrendingDown, TrendingUp } from "lucide-react";
import { RadialBarChart, RadialBar, ResponsiveContainer } from "recharts";

interface ExposureScoreChartProps {
  score: number;
  maxScore?: number;
  percentChange?: number;
  isMultiRow: boolean;
  backgroundImageUrl?: string;
}

export function GenericPieChart({
  score,
  isMultiRow,
  maxScore = 100,
  percentChange = 5,
  backgroundImageUrl = "//unpkg.com/three-globe/example/img/night-sky.png",
}: ExposureScoreChartProps) {
  const data = [{ name: "Score", value: score }];
  const isPositive = percentChange > 0;
  const innerRadius = !isMultiRow ? "70%" : "50%";
  const centerSpacing = !isMultiRow ? "gap-1" : "mt-4 gap-2";
  const showHeader = isMultiRow;
  const description = !isMultiRow ? "Exposure Score" : "Your Score";
  const fontSize = !isMultiRow ? "text-2xl" : "text-4xl";
  const height = !isMultiRow ? "50%" : "45%";

  return (
    <div
      className="flex flex-col items-center justify-center rounded-2xl w-full h-full relative overflow-hidden"
      style={{
        backgroundImage: `url(${backgroundImageUrl})`,
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {showHeader && (
        <h3 className="text-white text-2xl mt-4 font-bold">Secure Score</h3>
      )}

      {/* <div className="absolute inset-0 bg-black/30" /> */}
      <ResponsiveContainer width="100%" height="100%">
        <RadialBarChart
          cx="50%"
          cy={height}
          innerRadius={innerRadius}
          outerRadius="100%"
          barSize={25}
          startAngle={100}
          endAngle={-230}
          data={data}
        >
          <defs>
            <linearGradient id="scoreGradient" x1="1" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#FE0804" />
              <stop offset="50%" stopColor="#E3ED00" />
              <stop offset="100%" stopColor="#00FF00" />
            </linearGradient>
          </defs>

          <RadialBar
            dataKey="value"
            cornerRadius={50}
            fill="url(#scoreGradient)"
          />
        </RadialBarChart>
      </ResponsiveContainer>

      <div className="absolute inset-0 flex items-center justify-center">
        <div
          className={`flex flex-col items-center justify-center ${centerSpacing}`}
        >
          <p className={`text-white font-bold ${fontSize}`}>
            {score}/{maxScore}
          </p>
          <p className="text-gray-300 text-sm">{description}</p>
          <div
            className={`flex items-center gap-2 px-2 h-5 rounded-[10px] text-sm ${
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
        </div>
      </div>
    </div>
  );
}
