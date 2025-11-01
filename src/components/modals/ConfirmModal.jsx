// src/components/modals/ConfirmModal.jsx
import { AlertTriangle, X } from 'lucide-react';

/**
 * 🔹 ConfirmModal Component
 * Modal konfirmasi universal — dapat digunakan untuk aksi penting seperti hapus, simpan, atau reset data.
 *
 * Props:
 * - isOpen (bool): kontrol tampil atau tidaknya modal
 * - onClose (func): dipanggil ketika user menutup modal
 * - onConfirm (func): dipanggil ketika user menekan tombol konfirmasi
 * - title (string): judul modal
 * - message (string): pesan utama modal
 * - confirmText (string): teks tombol konfirmasi
 * - cancelText (string): teks tombol batal
 * - variant ('danger' | 'warning' | 'info'): menentukan warna tema
 * - isLoading (bool): menampilkan status loading pada tombol konfirmasi
 */
export default function ConfirmModal({
  isOpen,
  onClose,
  onConfirm,
  title = 'Konfirmasi',
  message = 'Apakah Anda yakin?',
  confirmText = 'Ya, Lanjutkan',
  cancelText = 'Batal',
  variant = 'danger',
  isLoading = false,
}) {
  if (!isOpen) return null;

  // ==============================
  // 🔹 Variant Styles
  // ==============================
  const variantStyles = {
    danger: {
      icon: 'bg-red-100 text-red-600',
      button: 'bg-red-600 hover:bg-red-700',
    },
    warning: {
      icon: 'bg-yellow-100 text-yellow-600',
      button: 'bg-yellow-600 hover:bg-yellow-700',
    },
    info: {
      icon: 'bg-blue-100 text-blue-600',
      button: 'bg-blue-600 hover:bg-blue-700',
    },
  };

  const currentVariant = variantStyles[variant] || variantStyles.danger;

  // ==============================
  // 🔹 Render
  // ==============================
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full animate-slideUp overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-200">
          <div className="flex items-center gap-3">
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center ${currentVariant.icon}`}
            >
              <AlertTriangle className="w-5 h-5" />
            </div>
            <h3 className="text-xl font-bold text-slate-800">{title}</h3>
          </div>

          <button
            onClick={onClose}
            disabled={isLoading}
            className="text-slate-400 hover:text-slate-600 transition-colors disabled:opacity-50"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          <p className="text-slate-600 leading-relaxed">{message}</p>
        </div>

        {/* Actions */}
        <div className="flex gap-3 p-6 bg-slate-50">
          {/* Cancel Button */}
          <button
            onClick={onClose}
            disabled={isLoading}
            className="
              flex-1 px-4 py-3 border border-slate-300 text-slate-700 rounded-xl
              hover:bg-white transition-colors font-medium
              disabled:opacity-50 disabled:cursor-not-allowed
            "
          >
            {cancelText}
          </button>

          {/* Confirm Button */}
          <button
            onClick={onConfirm}
            disabled={isLoading}
            className={`
              flex-1 px-4 py-3 text-white rounded-xl font-medium transition-colors
              disabled:opacity-50 disabled:cursor-not-allowed
              ${currentVariant.button}
            `}
          >
            {isLoading ? 'Memproses...' : confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}
