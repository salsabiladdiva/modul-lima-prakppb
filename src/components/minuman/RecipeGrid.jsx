// src/components/minuman/RecipeGrid.jsx
import { Clock, Star, ChefHat } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import FavoriteButton from '../common/FavoriteButton';

/**
 * 🔹 RecipeGrid (Minuman)
 * Menampilkan kumpulan resep minuman dengan animasi scroll dan tombol favorit.
 */
export default function RecipeGrid({ recipes, onRecipeClick }) {
  const [visibleCards, setVisibleCards] = useState(new Set());
  const cardRefs = useRef([]);

  // ==============================
  // 🔹 Intersection Observer untuk animasi muncul
  // ==============================
  useEffect(() => {
    cardRefs.current = cardRefs.current.slice(0, recipes.length);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.dataset.index);
            setTimeout(() => {
              setVisibleCards((prev) => new Set(prev).add(index));
            }, (index % 3) * 150); // delay antar kolom
          }
        });
      },
      { threshold: 0.1 }
    );

    cardRefs.current.forEach((ref, index) => {
      if (ref) {
        ref.dataset.index = index;
        observer.observe(ref);
      }
    });

    return () => observer.disconnect();
  }, [recipes]);

  // ==============================
  // 🔹 Render
  // ==============================
  return (
    <section>
      {/* Header */}
      <h1 className="text-3xl md:text-5xl font-bold text-slate-800 text-center mb-4">
        Jelajahi Resep Minuman
      </h1>
      <p className="text-center text-slate-500 max-w-2xl mx-auto mb-8">
        Temukan minuman segar, hangat, dan kekinian. Mulai dari kopi hingga jus buah, semua ada di sini.
      </p>

      {/* Recipe Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
        {recipes.map((recipe, index) => (
          <div
            key={recipe.id}
            ref={(el) => (cardRefs.current[index] = el)}
            className={`
              group transform transition-all duration-700
              ${visibleCards.has(index)
                ? 'translate-y-0 opacity-100'
                : 'translate-y-8 opacity-0'}
            `}
          >
            {/* Kartu Resep */}
            <div
              onClick={() => onRecipeClick && onRecipeClick(recipe.id)}
              className="
                relative cursor-pointer
                bg-white/15 backdrop-blur-xl
                border border-white/25
                rounded-2xl md:rounded-3xl
                overflow-hidden
                shadow-lg md:shadow-2xl
                shadow-green-500/5
                hover:shadow-green-500/15
                transition-all duration-500
                group-hover:scale-105 group-hover:bg-white/20
              "
            >
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-green-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Gambar Resep */}
              <div className="relative h-32 md:h-56 overflow-hidden">
                <img
                  src={recipe.image_url}
                  alt={recipe.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />

                {/* Favorite Button */}
                <div className="absolute top-3 right-3 z-10">
                  <FavoriteButton recipeId={recipe.id} size="sm" />
                </div>
              </div>

              {/* Konten */}
              <div className="relative z-10 p-4 md:p-8">
                {/* Header Info */}
                <div className="flex items-center justify-between mb-3 md:mb-4">
                  <span className="text-xs font-semibold text-green-700 bg-green-100/90 px-2 md:px-3 py-1 md:py-1.5 rounded-full">
                    Minuman
                  </span>

                  {recipe.average_rating > 0 && (
                    <div className="flex items-center space-x-1 bg-white/90 px-2 py-1 rounded-full">
                      <Star className="w-3 h-3 md:w-4 md:h-4 text-yellow-500 fill-current" />
                      <span className="text-xs md:text-sm font-semibold text-slate-700">
                        {recipe.average_rating.toFixed(1)}
                      </span>
                    </div>
                  )}
                </div>

                {/* Nama Resep */}
                <h3
                  className="
                    font-bold text-slate-800 text-base md:text-xl mb-3 md:mb-4
                    group-hover:text-green-600 transition-colors duration-200
                    line-clamp-2
                  "
                >
                  {recipe.name}
                </h3>

                {/* Info waktu & kesulitan */}
                <div className="flex items-center justify-between text-xs md:text-sm text-slate-600">
                  <InfoBadge icon={Clock} text={`${recipe.prep_time} menit`} />
                  <InfoBadge icon={ChefHat} text={recipe.difficulty || 'Mudah'} />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {recipes.length === 0 && (
        <div className="text-center py-16">
          <p className="text-slate-500">
            Minuman tidak ditemukan. Coba kata kunci lain.
          </p>
        </div>
      )}
    </section>
  );
}

/**
 * 🔸 Subcomponent: InfoBadge
 * Badge kecil berisi ikon dan teks (untuk waktu & kesulitan)
 */
function InfoBadge({ icon: Icon, text }) {
  return (
    <div className="flex items-center space-x-1 md:space-x-2 bg-white/70 px-2 md:px-3 py-1 md:py-2 rounded-full">
      <Icon className="w-3 h-3 md:w-4 md:h-4" />
      <span className="font-medium">{text}</span>
    </div>
  );
}
