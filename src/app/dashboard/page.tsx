"use client";
import {useState} from "react";
import {salesData} from "../../data/sales";

import DashboardLayout from "../../components/templates/DashboardLayout";
import SalesChart from "../../components/organisms/SalesChart";
import Button from "../../components/atoms/Button";
import KPI from "../../components/molecules/KPI";

export default function DashboardPage(){
 const [year,setYear]=useState<2022|2023|2024>(2024);
 const [chartType,setChartType]=useState<"bar"|"line"|"pie">("bar");

 const data=salesData[year];
 const total=data.reduce((a,b)=>a+b.sales,0);
 const avg=Math.round(total/data.length);
 const max=Math.max(...data.map(d=>d.sales));

 return <DashboardLayout>
  <h1 className="text-3xl font-bold mb-6">Sales Dashboard</h1>

  <div className="grid grid-cols-3 gap-4 mb-6">
   <KPI label="Total Sales" value={total}/>
   <KPI label="Average / Month" value={avg}/>
   <KPI label="Best Month" value={max}/>
  </div>

  <div className="flex gap-3 mb-4">
   {[2022,2023,2024].map(y=>
    <Button key={y} active={year===y} onClick={()=>setYear(y as any)}>{y}</Button>)}
   {["bar","line","pie"].map(t=>
    <Button key={t} active={chartType===t} onClick={()=>setChartType(t as any)}>{t}</Button>)}
  </div>

  <div className="bg-white rounded-xl shadow p-6">
   <SalesChart data={data} type={chartType}/>
  </div>
 </DashboardLayout>;
}