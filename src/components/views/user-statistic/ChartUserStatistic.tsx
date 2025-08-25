"use client";

import { TrendsResponse } from "@/src/lib/dtos/user-dto";
import { ApexOptions } from "apexcharts";
import { LineChartIcon } from "lucide-react";
import dynamic from "next/dynamic";
import { EmptyState } from "../reviewed/EmptyComponent";

const ReactApexChart = dynamic(() => import("react-apexcharts"), {
  ssr: false,
});

export function NovelTrendsChart({
  trendsData,
}: {
  trendsData: TrendsResponse[] | null;
}) {
  if (!trendsData || trendsData.length === 0) {
    return (
      <EmptyState
        title="No trends data available"
        description="Trend data is either hidden or not collected for this period"
        //   icon={LineChartIcon}
      />
    );
  }

  const chartOptions: ApexOptions = {
    chart: {
      type: "line",
      height: 350,
      toolbar: { show: false },
      fontFamily: "Inter, sans-serif",
    },
    stroke: {
      width: 3,
      curve: "smooth",
    },
    xaxis: {
      categories: trendsData.map((t) => t.period),
      labels: {
        style: {
          colors: "#6B7280",
          fontSize: "12px",
        },
      },
      axisBorder: {
        show: false,
      },
      axisTicks: {
        show: false,
      },
    },
    yaxis: {
      labels: {
        style: {
          colors: "#6B7280",
          fontSize: "12px",
        },
        formatter: (value: number) => value.toLocaleString(),
      },
    },
    grid: {
      borderColor: "#F3F4F6",
      strokeDashArray: 4,
      yaxis: {
        lines: {
          show: true,
        },
      },
    },
    colors: ["#465FFF"],
    dataLabels: {
      enabled: false,
    },
    tooltip: {
      y: {
        formatter: (value: number) => `${value.toLocaleString()} coins`,
      },
    },
  };

  const series = [
    {
      name: "Coins Earned",
      data: trendsData.map((t) => t.total_coins),
    },
  ];

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
      <h2 className="text-lg font-semibold text-gray-800 dark:text-white/90 mb-4">
        Coins Earned Over Time
      </h2>
      <div className="h-[350px]">
        <ReactApexChart
          options={chartOptions}
          series={series}
          type="line"
          height="100%"
        />
      </div>
    </div>
  );
}
export default ReactApexChart;
