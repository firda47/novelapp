"use client";
import dynamic from "next/dynamic";

const ReactApexChart = dynamic(() => import("react-apexcharts"), {
  ssr: false,
});

export const DonutChart = ({
  fileTypeData,
}: {
  fileTypeData: {
    type: string;
    count: number;
  }[];
}) => {
  return (
    <ReactApexChart
      options={{
        chart: {
          type: "donut",
        },
        labels: fileTypeData.map((item) => item.type.toUpperCase()),
        colors: ["#465FFF", "#9CB9FF", "#FF7043", "#4CAF50", "#FFC107"],
        legend: {
          position: "bottom",
        },
        dataLabels: {
          enabled: false,
        },
      }}
      series={fileTypeData.map((item) => item.count)}
      type="donut"
      height="100%"
    />
  );
};
export const AreaChart = ({ sizeHistory }: { sizeHistory: any }) => {
  return (
    <ReactApexChart
      options={{
        chart: {
          type: "area",
          toolbar: { show: false },
        },
        colors: ["#465FFF"],
        dataLabels: { enabled: false },
        stroke: { curve: "smooth" },
        xaxis: {
          type: "datetime",
          categories: sizeHistory.dates,
        },
        yaxis: {
          labels: {
            formatter: (value) => formatBytes(value),
          },
        },
        tooltip: {
          y: {
            formatter: (value) => formatBytes(value),
          },
        },
      }}
      series={[
        {
          name: "Storage Used",
          data: sizeHistory.sizes,
        },
      ]}
      type="area"
      height="100%"
    />
  );
};

function formatBytes(bytes: number, decimals = 2): string {
  if (bytes === 0) return "0 Bytes";

  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ["Bytes", "KB", "MB", "GB", "TB", "PB", "EB", "ZB", "YB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));

  return parseFloat(
    (bytes / Math.pow(k, i)).toFixed(dm) + " " + sizes[i]
  ).toString();
}
