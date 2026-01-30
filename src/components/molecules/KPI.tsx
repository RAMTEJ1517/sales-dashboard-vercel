export default function KPI({label,value}:{label:string;value:string|number}){
 return <div className="bg-white rounded-xl shadow p-4">
  <p className="text-gray-500 text-sm">{label}</p>
  <p className="text-2xl font-bold">{value}</p>
 </div>;
}