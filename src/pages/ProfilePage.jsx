// src/pages/ProfilePage.jsx
export default function ProfilePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50 p-4 md:p-8 pb-20 md:pb-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-6">
          Profil Pengguna
        </h1>

        {/* Profile Card */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-md border border-slate-200 p-6 md:p-8">
          <p className="text-slate-600 text-base">
            Konten halaman profil akan diisi di sini...
          </p>
        </div>
      </div>
    </div>
  );
}
