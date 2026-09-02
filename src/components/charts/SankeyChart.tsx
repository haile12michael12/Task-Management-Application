"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "@/hooks/use-theme";
import "chart.js/auto";
import {
  Chart,
  LinearScale,
  CategoryScale,
  Tooltip,
  Legend,
  ChartData,
  ChartOptions,
} from "chart.js";
import { SankeyController, Flow } from "chartjs-chart-sankey";
import { MainMenusCompactCard } from "../cards/gradient-card-compact";
import chroma from "chroma-js";

try {
  Chart.register(
    SankeyController,
    Flow,
    LinearScale,
    CategoryScale,
    Tooltip,
    Legend,
  );
} catch (e) {
  console.warn("SankeyController registration:", e);
}

type SankeyChartProps = {
  data: {
    from: string;
    to: string;
    flow: number;
  }[];
};

const colors = [
  "#3BC4F2", // Neon Blue
  "#7A69F9", // Electric Indigo
  "#F26378", // Coral Red
  "#F5833F", // Orange Gold
  "#4ADE80", // Soft Green
  "#A78BFA", // Soft Lavender
  "#FB923C", // Warm Orange
  "#F472B6", // Bubblegum Pink
  "#818CF8", // Periwinkle
  "#FCD34D", // Sunny Yellow
];

const SankeyChart = ({ data }: SankeyChartProps) => {
  const chartRef = useRef<HTMLCanvasElement>(null);
  const instanceRef = useRef<Chart | null>(null);
  const { theme } = useTheme();

  const validData = (data || []).filter(
    (d) => d && d.from && d.to && typeof d.flow === "number" && d.flow > 0 && !isNaN(d.flow)
  );

  useEffect(() => {
    if (!chartRef.current) return;

    if (instanceRef.current) {
      instanceRef.current.destroy();
      instanceRef.current = null;
    }

    if (validData.length === 0) return;

    try {
      const chartData: ChartData<
        "sankey",
        { from: string; to: string; flow: number }[]
      > = {
        labels: [],
        datasets: [
          {
            label: "Income Flow",
            data: validData,
            borderWidth: 0,
            borderColor: "#000",
            colorFrom: (ctx) => {
              const dataset = ctx.chart.data.datasets[0]?.data as {
                from: string;
                to: string;
                flow: number;
              }[];
              const from = dataset?.[ctx.dataIndex]?.from ?? "";
              const hash = [...from].reduce(
                (acc, char) => acc + char.charCodeAt(0),
                0,
              );
              const color = colors[hash % colors.length];
              return color;
            },
            colorTo: (ctx) => {
              const dataset = ctx.chart.data.datasets[0]?.data as {
                from: string;
                to: string;
                flow: number;
              }[];
              const from = dataset?.[ctx.dataIndex]?.from ?? "";
              const hash = [...from].reduce(
                (acc, char) => acc + char.charCodeAt(0),
                0,
              );
              const baseColor = colors[hash % colors.length];
              return chroma(baseColor).brighten(1.5).hex();
            },
            nodePadding: 40,
          },
        ],
      };

      const chartOptions: ChartOptions<"sankey"> = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
        },
        layout: { padding: 10 },
        color: theme === "dark" ? "#e5e7eb" : "#374151",
      };

      const chart = new Chart(chartRef.current, {
        type: "sankey",
        data: chartData,
        options: chartOptions,
      });

      instanceRef.current = chart;
    } catch (err) {
      console.warn("Failed to initialize Sankey chart:", err);
    }

    return () => {
      if (instanceRef.current) {
        instanceRef.current.destroy();
        instanceRef.current = null;
      }
    };
  }, [validData, theme]);

  return (
    <MainMenusCompactCard
      className="w-full"
      header={
        <div className="text-sm font-medium text-center text-neutral-700 dark:text-neutral-300 py-1">
          Category Flow Visualization
        </div>
      }
    >
      {validData.length === 0 ? (
        <div className="flex flex-col items-center justify-center p-8 text-center text-muted-foreground text-sm h-48">
          <p className="font-medium text-foreground/80 mb-1">No Flow Data Yet</p>
          <p className="text-xs">Add category subcategory amounts on the left to see the cash flow diagram.</p>
        </div>
      ) : (
        <div className="relative w-full h-64">
          <canvas ref={chartRef} />
        </div>
      )}
    </MainMenusCompactCard>
  );
};

export default SankeyChart;
