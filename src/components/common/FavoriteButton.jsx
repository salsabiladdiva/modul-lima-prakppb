// src/components/common/FavoriteButton.jsx
import { useState, useEffect } from 'react';
import { Heart } from 'lucide-react';

/**
 * 🔹 FavoriteButton Component
 * Komponen tombol favorit dengan animasi, dukungan localStorage, dan optional counter.
 */
export default function FavoriteButton({
  recipeId,
  onToggle,
  showCount = false,
  initialCount = 0,
  size = 'md',
}) {
  // ==============================
  // 🔹 State
  // ==============================
  const [isFavorited, setIsFavorited] = useState(false);
  const [favoriteCount, setFavoriteCount] = useState(initialCount);
  const [isAnimating, setIsAnimating] = useState(false);

  // ==============================
  // 🔹 Ukuran tombol & ikon
  // ==============================
  const sizes = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12',
  };

  const iconSizes = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6',
  };

  // ==============================
  // 🔹 Cek status favorit saat mount
  // ==============================
  useEffect(() => {
    const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
    setIsFavorited(favorites.includes(recipeId));
  }, [recipeId]);

  // ==============================
  // 🔹 Handler Toggle Favorite
  // ==============================
  const handleToggle = (e) => {
    e.stopPropagation(); // Hindari trigger click di parent card
    setIsAnimating(true);
    setTimeout(() => setIsAnimating(false), 300);

    // Ambil data favorit di localStorage
    const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
    const index = favorites.indexOf(recipeId);

    let newFavoritedState;

    if (index > -1) {
      // Hapus dari favorites
      favorites.splice(index, 1);
      newFavoritedState = false;
      setFavoriteCount((prev) => Math.max(0, prev - 1));
    } else {
      // Tambahkan ke favorites
      favorites.push(recipeId);
      newFavoritedState = true;
      setFavoriteCount((prev) => prev + 1);
    }

    // Simpan ke localStorage
    localStorage.setItem('favorites', JSON.stringify(favorites));
    setIsFavorited(newFavoritedState);

    // Callback ke parent jika ada
    if (onToggle) onToggle(recipeId, newFavoritedState);
  };

  // ==============================
  // 🔹 Render UI
  // ==============================
  return (
    <button
      onClick={handleToggle}
      title={isFavorited ? 'Remove from favorites' : 'Add to favorites'}
      className={`
        ${sizes[size]}
        rounded-full flex items-center justify-center gap-1.5
        backdrop-blur-sm shadow-md hover:shadow-lg
        transition-all duration-200 group
        ${isFavorited
          ? 'bg-red-500 hover:bg-red-600 text-white'
          : 'bg-white/90 hover:bg-white text-slate-700 hover:text-red-500'}
        ${isAnimating ? 'scale-125' : 'scale-100'}
      `}
    >
      <Heart
        className={`
          ${iconSizes[size]}
          transition-all duration-200
          ${isFavorited ? 'fill-current' : ''}
          ${isAnimating ? 'animate-pulse' : ''}
        `}
      />
      {showCount && favoriteCount > 0 && (
        <span className="text-xs font-semibold">
          {favoriteCount > 999 ? '999+' : favoriteCount}
        </span>
      )}
    </button>
  );
}
