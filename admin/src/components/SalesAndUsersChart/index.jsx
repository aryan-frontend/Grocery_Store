
"use client";

import React from "react";
import {
    Area,
    AreaChart,
    CartesianGrid,
    Tooltip,
    XAxis,
    YAxis,
} from "recharts";



const data = [
    { label: "Jan", x: 4000, y: 2400 },
    { label: "Feb", x: 3000, y: 1398 },
    { label: "Mar", x: 5000, y: 3800 },
    { label: "Apr", x: 4780, y: 3908 },
    { label: "May", x: 5890, y: 4800 },
    { label: "Jun", x: 6390, y: 5200 },
];

export const SalesAndUsersComponent = () => {
    return (
        <div className="bg-white p-5 rounded-md shadow-md mt-5">
            <h2 className="text-[18px] text-gray-700 font-[600] mb-5">
                Total Users & Total Sales
            </h2>

            <div className="w-full">
                <AreaChart
                    style={{
                        width: "100%",
                        maxHeight: "70vh",
                        aspectRatio: 1.618,
                    }}
                    responsive
                    data={data}
                    margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
                >
                    <defs>
                        <linearGradient id="colorUv" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#8884d8" stopOpacity={0.8} />
                            <stop offset="95%" stopColor="#8884d8" stopOpacity={0} />
                        </linearGradient>

                        <linearGradient id="colorPv" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#82ca9d" stopOpacity={0.8} />
                            <stop offset="95%" stopColor="#82ca9d" stopOpacity={0} />
                        </linearGradient>
                    </defs>

                    <CartesianGrid strokeDasharray="3 3" />

                    <XAxis dataKey="label" />
                    <YAxis width="auto" />

                    <Tooltip />

                    <Area
                        type="monotone"
                        dataKey="x"
                        stroke="#8884d8"
                        activeDot={{ r: 6 }}
                        fillOpacity={1}
                        fill="url(#colorUv)"
                        isAnimationActive={true}
                        animationBegin={200}
                        animationDuration={1300}
                    />

                    <Area
                        type="monotone"
                        dataKey="y"
                        stroke="#82ca9d"
                        activeDot={{ r: 6 }}
                        fillOpacity={1}
                        fill="url(#colorPv)"
                        isAnimationActive={true}
                    />
                </AreaChart>
            </div>

        </div>
    );
};
