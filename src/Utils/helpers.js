// src/utils/helpers.js

/**
 * 🕒 Format tanggal ke bentuk yang mudah dibaca (contoh: "1 November 2025")
 * @param {string} dateString - ISO date string
 * @returns {string} - Formatted date
 */
export function formatDate(dateString) {
  if (!dateString) return '';
  const date = new Date(dateString);
  const options = { year: 'numeric', month: 'long', day: 'numeric' };
  return date.toLocaleDateString('id-ID', options);
}

/**
 * ⏱ Format waktu relatif (contoh: "2 jam yang lalu", "3 hari yang lalu")
 * @param {string} dateString - ISO date string
 * @returns {string} - Relative time string
 */
export function formatRelativeTime(dateString) {
  if (!dateString) return '';
  const date = new Date(dateString);
  const now = new Date();
  const diffInSeconds = Math.floor((now - date) / 1000);

  if (diffInSeconds < 60) return 'Baru saja';
  const diffInMinutes = Math.floor(diffInSeconds / 60);
  if (diffInMinutes < 60) return `${diffInMinutes} menit yang lalu`;
  const diffInHours = Math.floor(diffInMinutes / 60);
  if (diffInHours < 24) return `${diffInHours} jam yang lalu`;
  const diffInDays = Math.floor(diffInHours / 24);
  if (diffInDays < 7) return `${diffInDays} hari yang lalu`;
  const diffInWeeks = Math.floor(diffInDays / 7);
  if (diffInWeeks < 4) return `${diffInWeeks} minggu yang lalu`;
  const diffInMonths = Math.floor(diffInDays / 30);
  if (diffInMonths < 12) return `${diffInMonths} bulan yang lalu`;
  const diffInYears = Math.floor(diffInDays / 365);
  return `${diffInYears} tahun yang lalu`;
}

/**
 * 🎨 Mendapatkan warna badge untuk tingkat kesulitan resep
 * @param {string} difficulty - "mudah", "sedang", atau "sulit"
 * @returns {string} - Tailwind color classes
 */
export function getDifficultyColor(difficulty) {
  const colors = {
    mudah: 'bg-green-100 text-green-800',
    sedang: 'bg-yellow-100 text-yellow-800',
    sulit: 'bg-red-100 text-red-800',
  };
  return colors[difficulty?.toLowerCase()] || 'bg-gray-100 text-gray-800';
}

/**
 * 🍽 Mendapatkan emoji untuk kategori resep
 * @param {string} category - "makanan" atau "minuman"
 * @returns {string} - Emoji string
 */
export function getCategoryEmoji(category) {
  const emojis = {
    makanan: '🍛',
    minuman: '🥤',
  };
  return emojis[category?.toLowerCase()] || '🍽';
}

/**
 * ⭐ Memvalidasi rating agar berada di antara 1–5
 * @param {number} rating - Rating value
 * @returns {boolean} - True jika valid
 */
export function isValidRating(rating) {
  return typeof rating === 'number' && rating >= 1 && rating <= 5;
}

/**
 * 🌟 Membuat tampilan rating bintang (contoh: ★★★★☆)
 * @param {number} rating - Nilai rating (0–5)
 * @returns {string} - String berisi simbol bintang
 */
export function getStarRating(rating) {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

  return (
    '★'.repeat(fullStars) +
    (hasHalfStar ? '⯪' : '') +
    '☆'.repeat(emptyStars)
  );
}

/**
 * ✂️ Memotong teks panjang agar tidak melebihi batas karakter
 * @param {string} text - Teks yang akan dipotong
 * @param {number} length - Panjang maksimum (default: 100)
 * @returns {string} - Teks yang telah dipotong
 */
export function truncateText(text, length = 100) {
  if (!text) return '';
  return text.length <= length ? text : text.substring(0, length) + '...';
}

/**
 * 🧭 Fungsi debounce untuk mencegah pemanggilan fungsi terlalu sering
 * @param {Function} func - Fungsi yang akan di-debounce
 * @param {number} wait - Waktu tunggu dalam milidetik (default: 300ms)
 * @returns {Function} - Fungsi baru dengan mekanisme debounce
 */
export function debounce(func, wait = 300) {
  let timeout;
  return function executedFunction(...args) {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}
