import Link from "next/link";
export default function Home(){
 return <div className="p-10">
  <h1 className="text-3xl font-bold">Sales Dashboard</h1>
  <Link href="/dashboard" className="text-blue-600 underline">Open Dashboard</Link>
 </div>;
}