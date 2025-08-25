"use client";

import { BarChartIcon } from "lucide-react";
import { RevenueVisibility } from "@/src/lib/dtos/user-dto";
import { NovelStatisticsResponse } from "@/src/lib/validations/user-validation";
import { formatNumber } from "@/src/utils/timeAgo";
import ReactApexChart from "../user-statistic/ChartUserStatistic";
import { ApexOptions } from "apexcharts";
import { EmptyStatsState } from "../user-statistic/EmptyStatsState";

export function RevenueTrendsChart({
  novels,
  visibility,
}: {
  novels: NovelStatisticsResponse[];
  visibility: RevenueVisibility;
}) {
  if (novels.length === 0) {
    return (
      <EmptyStatsState
        title="No Revenue Data"
        description="No revenue statistics available for this period"
        icon={BarChartIcon}
      />
    );
  }
  const series = [
    {
      name: "Coins Earned",
      data: novels.map((novel) => ({
        x: novel.title,
        y: visibility === "detailed" ? novel.total_coins : 1,
        transactions: novel.total_transactions,
      })),
    },
  ];

  const options: ApexOptions = {
    chart: {
      type: "bar",
      height: 350,
      toolbar: { show: false },
      fontFamily: "Outfit, sans-serif",
    },
    plotOptions: {
      bar: {
        borderRadius: 6,
        horizontal: true,
        columnWidth: "60%",
      },
    },
    dataLabels: {
      enabled: false,
    },
    stroke: {
      show: true,
      width: 2,
      colors: ["transparent"],
    },
    fill: {
      type: "gradient",
      gradient: {
        shade: "light",
        type: "horizontal",
        shadeIntensity: 0.5,
        gradientToColors: ["#93c5fd"], // Lighter blue
        opacityFrom: 0.9,
        opacityTo: 0.6,
      },
    },
    xaxis: {
      labels: {
        style: {
          fontSize: "12px",
          colors: ["#6B7280"],
        },
        // formatter: (value: number) =>
        //   visibility === "detailed"
        //     ? `${formatNumber(value)}`
        //     : "●".repeat(Math.min(5, Math.floor(value / 1000))),

        formatter: (value: string) => value,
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
          fontSize: "13px",
          colors: ["#374151"],
        },
      },
    },
    tooltip: {
      theme: "light",
      y: {
        formatter: (val: number) =>
          visibility === "detailed"
            ? `${formatNumber(val)} coins`
            : "Data hidden",
      },
    },
    grid: {
      borderColor: "#E5E7EB",
      row: {
        colors: ["transparent"],
        opacity: 0.5,
      },
    },
    colors: ["#3b82f6"],
  };

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
      <h2 className="text-lg font-semibold text-gray-800 dark:text-white/90 mb-4">
        Novel Revenue Distribution
      </h2>
      <div className="h-[350px]">
        <ReactApexChart
          options={options as ApexOptions}
          series={series}
          type="bar"
          height="100%"
        />
      </div>
    </div>
  );
}
