"use client";

import Card from "@/components/masterview/card";
import { Monitor } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { GenericPieChart } from "./generic-pie-chart";

interface CardAndChartRowProps {
  cards: Array<{
    icon?: React.ReactNode;
    count: number;
    maxValue?: number;
    name: string;
    percentChange?: number;
  }>;
  showChart: boolean;
  chartScore: number;
  chartPercentageChange: number;
  chartMaxScore?: number;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function useIsMultiRow(deps: any[] = []) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isMultiRow, setIsMultiRow] = useState(false);

  useEffect(() => {
    const checkRows = () => {
      if (!containerRef.current) return;
      const cards = Array.from(containerRef.current.children);
      const topPositions = new Set(
        cards.map((el) => (el as HTMLElement).offsetTop)
      );
      setIsMultiRow(topPositions.size > 1);
    };

    const raf = requestAnimationFrame(checkRows);
    window.addEventListener("resize", checkRows);
    checkRows();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", checkRows);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return { containerRef, isMultiRow };
}

const CARD_CHART_LAYOUT = {
  grid: "grid-cols-4",
  cards: "col-span-4 lg:col-span-3",
  chart: "col-span-4 lg:col-span-1",
};
const NO_CHART_LAYOUT = {
  grid: "grid-cols-4",
  cards: "col-span-4 lg:col-span-4",
};

export function CardAndChartRow({
  cards,
  showChart,
  chartScore,
  chartPercentageChange,
  chartMaxScore = 100,
}: CardAndChartRowProps) {
  const grid_layout = showChart ? CARD_CHART_LAYOUT : NO_CHART_LAYOUT;

  const { containerRef, isMultiRow } = useIsMultiRow([cards.length]);
  const [cardContainerHeight, setCardContainerHeight] = useState(0);

  useEffect(() => {
    if (!containerRef.current) return;
    const updateHeight = () => {
      if (containerRef.current) {
        setCardContainerHeight(containerRef.current.offsetHeight);
      }
    };
    updateHeight();
    const resizeObserver = new ResizeObserver(updateHeight);
    resizeObserver.observe(containerRef.current);
    window.addEventListener("resize", updateHeight);
    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("resize", updateHeight);
    };
  }, [isMultiRow, cards.length, containerRef]);

  return (
    <div className="w-full">
      <div className={`grid ${grid_layout.grid} gap-4 items-stretch`}>
        {/* Cards */}
        <div className={grid_layout.cards}>
          <div
            className="grid overflow-y-auto scrollbar-visible scrollbar-thin
              scrollbar-thumb-lime-400/30 scrollbar-track-lime-400 gap-4"
            style={{
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              justifyContent: "start",
              maxHeight: isMultiRow ? "370px" : "calc(2 * (120px + 16px))",
            }}
            ref={containerRef}
          >
            {cards.length > 0 ? (
              cards.map((card, index) => (
                <Card
                  key={index}
                  value={card.count}
                  text={card.name}
                  icon={card.icon}
                  maxValue={card?.maxValue}
                  percentChange={card?.percentChange}
                />
              ))
            ) : (
              <>
                <Card
                  key={0}
                  value={0}
                  text={"No Data Available"}
                  icon={<Monitor color={"#7B67ED"} size={40} strokeWidth={3} />}
                />
                <Card
                  key={0}
                  value={0}
                  text={"No Data Available"}
                  icon={<Monitor color={"#7B67ED"} size={40} strokeWidth={3} />}
                />
              </>
            )}
          </div>
        </div>

        {showChart && (
          <div className={CARD_CHART_LAYOUT.chart}>
            <div
              className="flex w-full rounded-xl 
outline-2 outline-offset-[-1px] outline-lime-400/20 
items-center justify-center"
              style={{
                height: cardContainerHeight
                  ? `${cardContainerHeight}px`
                  : "350px",
                transition: "height 0.2s ease-in-out",
              }}
            >
              <GenericPieChart
                score={chartScore}
                maxScore={chartMaxScore}
                percentChange={chartPercentageChange}
                isMultiRow={isMultiRow}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
