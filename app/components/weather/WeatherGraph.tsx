"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { HourlyForecast } from "@/app/types/weather";
import styles from "@/app/components/ui/WeatherGraph.module.scss";

interface WeatherGraphProps {
  data: HourlyForecast[];
  timezone: string;
}

export default function WeatherGraph({ data, timezone }: WeatherGraphProps) {
  const chartData = data.slice(0, 24).map((item) => {
    return {
      time: new Intl.DateTimeFormat("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        timeZone: timezone,
      }).format(new Date(item.dt * 1000)),
      temp: Math.round(item.temp),
      feels_like: Math.round(item.feels_like),
    };
  });

  return (
    <div className={styles.graphContainer}>
      <h3 className={styles.title}>24-Hour Forecast</h3>

      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={chartData}
          margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
        >
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#333" />

          <XAxis
            dataKey="time"
            tick={{ fill: "#9ca3af", fontSize: 12 }}
            tickLine={false}
            axisLine={false}
            minTickGap={30}
          />

          <YAxis
            tick={{ fill: "#9ca3af", fontSize: 12 }}
            tickLine={false}
            axisLine={false}
            tickFormatter={(value) => `${value}°`}
          />

          <Tooltip
            content={({ active, payload, label }) => {
              if (active && payload && payload.length) {
                return (
                  <div className={styles.tooltip}>
                    <p style={{ color: "#e0e2eb", marginBottom: "8px" }}>
                      {label}
                    </p>
                    <p style={{ color: "#415edcff" }}>
                      Temp: {payload[0].value}°C
                    </p>
                    <p style={{ color: "#97a2d8" }}>
                      Feels like: {payload[1].value}°C
                    </p>
                  </div>
                );
              }
              return null;
            }}
          />

          <Line
            type="monotone"
            dataKey="temp"
            stroke="#24378f"
            strokeWidth={3}
            dot={false}
            activeDot={{ r: 6, fill: "#24378f" }}
          />

          <Line
            type="monotone"
            dataKey="feels_like"
            stroke="#97a2d8"
            strokeWidth={2}
            strokeDasharray="5 5"
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
