export default function Header() {
  return (
    <nav className="bg-white border-b sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <div className="text-2xl font-black tracking-tighter text-blue-600">CEVAYS</div>
        <ul className="hidden md:flex space-x-8 font-medium text-gray-700">
          <li className="hover:text-blue-600 cursor-pointer">Shop</li>
          <li className="hover:text-blue-600 cursor-pointer">New Arrivals</li>
          <li className="hover:text-blue-600 cursor-pointer">Brands</li>
        </ul>
        <div className="flex items-center space-x-5">
          <button className="text-gray-700 hover:text-blue-600">🔍</button>
          <div className="relative cursor-pointer">
            <span className="text-xl">🛒</span>
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] rounded-full h-4 w-4 flex items-center justify-center">0</span>
          </div>
        </div>
      </div>
    </nav>
  );
}