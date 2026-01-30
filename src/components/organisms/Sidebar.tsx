export default function Sidebar(){
 return <aside className="w-56 bg-white shadow p-6 space-y-4">
  <h2 className="font-bold text-xl">Menu</h2>
  <nav className="space-y-2">
   <p className="font-medium">Dashboard</p>
   <p className="text-gray-500">Reports</p>
   <p className="text-gray-500">Settings</p>
  </nav>
 </aside>;
}