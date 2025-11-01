// src/components/MobileNavbar.jsx
import { Home, ChefHat, Coffee, User, Plus } from 'lucide-react';

/**
 * 🔹 MobileNavbar Component
 * Navbar bawah untuk tampilan mobile dengan tombol navigasi dan tombol tambah resep mengambang (floating button).
 */
export default function MobileNavbar({ currentPage, onNavigate, onCreateRecipe }) {
  const navItems = [
    { id: 'home', label: 'Beranda', icon: Home },
    { id: 'makanan', label: 'Makanan', icon: ChefHat },
    { id: 'minuman', label: 'Minuman', icon: Coffee },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  return (
    <>
      {/* =========================
          🔸 Floating "Buat Resep" Button
      ========================== */}
      {onCreateRecipe && (
        <button
          onClick={onCreateRecipe}
          className="
            md:hidden fixed bottom-20 right-4 z-50
            w-14 h-14 rounded-full flex items-center justify-center
            bg-blue-600 text-white
            shadow-lg hover:shadow-xl
            hover:bg-blue-700 transform hover:scale-110
            transition-all duration-200
          "
          aria-label="Buat Resep"
        >
          <Plus className="w-6 h-6" />
        </button>
      )}

      {/* =========================
          🔸 Bottom Navigation Bar
      ========================== */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-100 px-4 py-1 shadow-[0_-2px_8px_rgba(0,0,0,0.05)]">
        <div className="flex items-center justify-around max-w-sm mx-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;

            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`
                  flex flex-col items-center justify-center
                  py-2 px-3 transition-all duration-200
                  ${isActive ? 'text-blue-600' : 'text-gray-400 hover:text-blue-500'}
                `}
              >
                <Icon
                  size={22}
                  className={`mb-1 transition-all duration-200 ${isActive ? 'scale-110' : 'scale-100'}`}
                  strokeWidth={isActive ? 2.2 : 1.6}
                />
                <span
                  className={`text-[11px] font-medium ${
                    isActive ? 'text-blue-600' : 'text-gray-500'
                  }`}
                >
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
