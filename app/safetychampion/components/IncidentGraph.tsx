// ...existing code...
"use client"
import { ChartConfig, ChartContainer } from "@/components/ui/chart"
import { Bar, BarChart, CartesianGrid, LabelList, Tooltip, XAxis, YAxis } from "recharts"


// Dummy incident data for Plant-1 .. Plant-18
const plantIncidentData = [
    { plant: "Plant-1", total: 30, minor: 12, major: 4, critical: 2 },
    { plant: "Plant-2", total: 10, minor: 8, major: 1, critical: 1 },
    { plant: "Plant-3", total: 18, minor: 15, major: 3, critical: 0 },
    { plant: "Plant-4", total: 5, minor: 5, major: 0, critical: 0 },
    { plant: "Plant-5", total: 26, minor: 20, major: 5, critical: 1 },
    { plant: "Plant-6", total: 11, minor: 9, major: 2, critical: 0 },
    { plant: "Plant-7", total: 8, minor: 7, major: 1, critical: 0 },
    { plant: "Plant-8", total: 18, minor: 14, major: 4, critical: 0 },
    { plant: "Plant-9", total: 12, minor: 10, major: 2, critical: 0 },
    { plant: "Plant-10", total: 6, minor: 6, major: 0, critical: 0 },
    { plant: "Plant-11", total: 23, minor: 18, major: 3, critical: 2 },
    { plant: "Plant-12", total: 12, minor: 11, major: 1, critical: 0 },
    { plant: "Plant-13", total: 4, minor: 4, major: 0, critical: 0 },
    { plant: "Plant-14", total: 15, minor: 13, major: 2, critical: 0 },
    { plant: "Plant-15", total: 21, minor: 16, major: 4, critical: 1 },
    { plant: "Plant-16", total: 3, minor: 3, major: 0, critical: 0 },
    { plant: "Plant-17", total: 28, minor: 21, major: 6, critical: 1 },
    { plant: "Plant-18", total: 2, minor: 2, major: 0, critical: 0 },
]

const chartConfig = {
    minor: { label: "Minor", color: "#10b981" },
    major: { label: "Major", color: "#f59e0b" },
    critical: { label: "Critical", color: "#ef4444" },
    total: { label: "Total", color: "#3b82f6" },
} satisfies ChartConfig

export default function IncidentGraph() {
    return (
        <div className="h-full w-full flex justify-center bg-white rounded-lg shadow-md">
            <ChartContainer config={chartConfig} className=" h-[70%] w-[95%] bg-gray-300">
                <BarChart accessibilityLayer data={plantIncidentData}>
                    <CartesianGrid vertical={false} />
                    <XAxis
                        dataKey="plant"
                        tickLine={false}
                        tickMargin={15}
                        axisLine={false}
                        tickFormatter={(value) => value.slice(0, 12)}
                    />
                    <YAxis />
                    <Tooltip  />
                   
                    {/* <Bar dataKey="minor" fill="var(--color-minor)" radius={4} />
                    <Bar dataKey="major" fill="var(--color-major)" radius={4} />
                    <Bar dataKey="critical" fill="var(--color-critical)" radius={4} /> */}
                    <Bar dataKey="total" fill="var(--color-total)" radius={5} >
                        <LabelList dataKey="total" position="top" style={{ fill: "black", fontSize: 12, fontWeight: "bold" }} />
                    </Bar>
                </BarChart>
            </ChartContainer>
        </div>
    )
}   