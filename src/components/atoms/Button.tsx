type Props={children:React.ReactNode;active?:boolean;onClick?:()=>void};
export default function Button({children,active,onClick}:Props){
 return <button onClick={onClick}
 className={`px-4 py-2 rounded font-medium transition ${active?"bg-blue-600 text-white":"bg-white border hover:bg-gray-100"}`}>
 {children}
 </button>;
}