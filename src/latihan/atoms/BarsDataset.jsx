import { BarChart } from "@mui/x-charts/BarChart";

function valueFormatter(value) {
  return `${value}mm`;
}

const chartSetting = {
  yAxis: [
    {
      label: "rainfall (mm)",
      width: 60,
    },
  ],
  height: 300,
};

export default function BarsDataset(props) {
  const { data } = props;

  return (
    <BarChart
      dataset={data}
      xAxis={[{ dataKey: "month" }]}
      series={[
        { dataKey: "london", label: "London", valueFormatter },
        { dataKey: "paris", label: "Paris", valueFormatter },
        { dataKey: "newYork", label: "New York", valueFormatter },
        { dataKey: "seoul", label: "Seoul", valueFormatter },
      ]}
      {...chartSetting}
    />
  );
}