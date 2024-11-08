"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar({ menuOptions }) {
  const pathname = usePathname();
  const currentPath = pathname.slice(0);

  return (
    <aside className='w-64 bg-gray-200 text-black p-6 min-h-screen'>
      <h2 className='text-xl font-semibold mb-6'>Flahybase</h2>
      <nav>
        {menuOptions.map((item, index) => (
          <Link
            key={item.title + index}
            href={item.path}
            className={`flex items-center p-2 mb-4 rounded transition-colors duration-200 
              ${
                currentPath === item.path
                  ? "bg-white text-gray-800"
                  : "hover:bg-white"
              }`}>
            {item.title}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
