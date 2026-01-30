"use client";
import {LineChart,Line,BarChart,Bar,PieChart,Pie,XAxis,YAxis,Tooltip,ResponsiveContainer} from "recharts";

export default function SalesChart({data,type}:{data:any[];type:"bar"|"line"|"pie"}) {
 if(type==="pie"){
  return <ResponsiveContainer width="100%" height={300}>
   <PieChart><Pie data={data} dataKey="sales" label /><Tooltip/></PieChart>
  </ResponsiveContainer>;
 }
 const Chart= type==="line"?LineChart:BarChart;
 return <ResponsiveContainer width="100%" height={300}>
  <Chart data={data}>
   <XAxis dataKey="month"/><YAxis/><Tooltip/>
   {type==="line"?<Line dataKey="sales"/>:<Bar dataKey="sales"/>}
  </Chart>
 </ResponsiveContainer>;
}