// src/pages/CreateRecipePage.jsx
import { useState, useEffect } from 'react';
import {
  ArrowLeft,
  Upload,
  X,
  Plus,
  Image as ImageIcon,
  Loader,
  Save,
  AlertCircle,
  CheckCircle,
} from 'lucide-react';
import recipeService from '../services/recipeService';
import uploadService from '../services/uploadService';
import {
  saveDraft,
  loadDraft,
  deleteDraft,
  hasDraft,
  getDraftTimestamp,
  formatDraftTime,
} from '../Utils/draftStorage';
import ConfirmModal from '../components/modals/ConfirmModal';

export default function CreateRecipePage({ onBack, onSuccess }) {
  // ==============================
  // 🔹 State Management
  // ==============================
  const [currentStep, setCurrentStep] = useState('upload');
  const [formData, setFormData] = useState({
    name: '',
    category: 'makanan',
    description: '',
    prep_time: '',
    cook_time: '',
    servings: '',
    difficulty: 'mudah',
    is_featured: false,
  });
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [uploadedImageUrl, setUploadedImageUrl] = useState('');
  const [ingredients, setIngredients] = useState([{ name: '', quantity: '' }]);
  const [steps, setSteps] = useState(['']);
  const [uploading, setUploading] = useState(false);
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState('');
  const [showDraftModal, setShowDraftModal] = useState(false);
  const [draftTimestamp, setDraftTimestamp] = useState(null);
  const [autoSaveEnabled, setAutoSaveEnabled] = useState(true);

  // ==============================
  // 🔹 Draft Handling
  // ==============================
  useEffect(() => {
    if (hasDraft('create')) {
      const timestamp = getDraftTimestamp('create');
      setDraftTimestamp(timestamp);
      setShowDraftModal(true);
    }
  }, []);

  // Auto-save every 30 seconds (only in form step)
  useEffect(() => {
    if (!autoSaveEnabled || currentStep !== 'form') return;
    const interval = setInterval(() => handleSaveDraft(), 30000);
    return () => clearInterval(interval);
  }, [formData, ingredients, steps, autoSaveEnabled, currentStep]);

  const handleLoadDraft = () => {
    const draft = loadDraft('create');
    if (draft) {
      setFormData(draft.formData || formData);
      setIngredients(draft.ingredients || ingredients);
      setSteps(draft.steps || steps);

      if (draft.uploadedImageUrl) {
        setUploadedImageUrl(draft.uploadedImageUrl);
        setImagePreview(draft.uploadedImageUrl);
        setCurrentStep('form');
      }

      setShowDraftModal(false);
      alert('Draft berhasil dimuat!');
    }
  };

  const handleDiscardDraft = () => {
    deleteDraft('create');
    setShowDraftModal(false);
    setDraftTimestamp(null);
  };

  const handleSaveDraft = () => {
    const draftData = {
      formData,
      ingredients,
      steps,
      uploadedImageUrl,
    };

    const success = saveDraft(draftData, 'create');
    if (success) {
      const timestamp = getDraftTimestamp('create');
      setDraftTimestamp(timestamp);
    }
  };

  // ==============================
  // 🔹 Image Handling
  // ==============================
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      setError('Ukuran file maksimal 5MB');
      return;
    }

    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
    if (!allowedTypes.includes(file.type)) {
      setError('Format file harus .jpg, .jpeg, .png, atau .webp');
      return;
    }

    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
    setError('');
  };

  const handleUploadImage = async () => {
    if (!imageFile) {
      setError('Pilih gambar terlebih dahulu');
      return;
    }

    try {
      setUploading(true);
      setError('');

      const uploadResult = await uploadService.uploadImage(imageFile);

      if (uploadResult.success) {
        setUploadedImageUrl(uploadResult.data.url);
        setCurrentStep('form');
        alert('Gambar berhasil diupload! Silakan isi form resep.');
      } else {
        throw new Error(uploadResult.error || 'Gagal upload gambar');
      }
    } catch (err) {
      setError(err.message || 'Gagal mengupload gambar');
    } finally {
      setUploading(false);
    }
  };

  const handleChangeImage = () => {
    setCurrentStep('upload');
    setImageFile(null);
    setImagePreview(null);
    setUploadedImageUrl('');
    if (imagePreview) URL.revokeObjectURL(imagePreview);
  };

  const handleRemoveImage = () => {
    setImageFile(null);
    setImagePreview(null);
    if (imagePreview) URL.revokeObjectURL(imagePreview);
  };

  // ==============================
  // 🔹 Form Handling
  // ==============================
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  // Ingredients
  const handleIngredientChange = (index, field, value) => {
    const newIngredients = [...ingredients];
    newIngredients[index][field] = value;
    setIngredients(newIngredients);
  };

  const addIngredient = () => setIngredients([...ingredients, { name: '', quantity: '' }]);

  const removeIngredient = (index) => {
    if (ingredients.length > 1) {
      setIngredients(ingredients.filter((_, i) => i !== index));
    }
  };

  // Steps
  const handleStepChange = (index, value) => {
    const newSteps = [...steps];
    newSteps[index] = value;
    setSteps(newSteps);
  };

  const addStep = () => setSteps([...steps, '']);

  const removeStep = (index) => {
    if (steps.length > 1) {
      setSteps(steps.filter((_, i) => i !== index));
    }
  };

  // ==============================
  // 🔹 Validation & Submission
  // ==============================
  const validateForm = () => {
    if (!formData.name.trim()) return setError('Nama resep wajib diisi'), false;
    if (formData.name.trim().length < 3)
      return setError('Nama resep minimal 3 karakter'), false;
    if (!formData.prep_time || formData.prep_time <= 0)
      return setError('Waktu persiapan harus lebih dari 0'), false;
    if (!formData.cook_time || formData.cook_time <= 0)
      return setError('Waktu memasak harus lebih dari 0'), false;
    if (!formData.servings || formData.servings <= 0)
      return setError('Jumlah porsi harus lebih dari 0'), false;

    const validIngredients = ingredients.filter(
      (ing) => ing.name.trim() && ing.quantity.trim()
    );
    if (validIngredients.length === 0)
      return setError('Minimal harus ada 1 bahan'), false;

    const validSteps = steps.filter((step) => step.trim());
    if (validSteps.length === 0)
      return setError('Minimal harus ada 1 langkah'), false;

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!uploadedImageUrl)
      return setError('Gambar harus diupload terlebih dahulu');

    if (!validateForm()) return;

    try {
      setCreating(true);

      const validIngredients = ingredients.filter(
        (ing) => ing.name.trim() && ing.quantity.trim()
      );
      const validSteps = steps.filter((step) => step.trim());

      const recipeData = {
        ...formData,
        name: formData.name.trim(),
        description: formData.description.trim(),
        image_url: uploadedImageUrl,
        prep_time: parseInt(formData.prep_time),
        cook_time: parseInt(formData.cook_time),
        servings: parseInt(formData.servings),
        ingredients: validIngredients,
        steps: validSteps,
      };

      const result = await recipeService.createRecipe(recipeData);

      if (result.success) {
        alert('Resep berhasil dibuat!');
        deleteDraft('create');
        onSuccess?.(result.data) || onBack?.();
      } else {
        throw new Error(result.message || 'Gagal membuat resep');
      }
    } catch (err) {
      setError(err.message || 'Terjadi kesalahan saat membuat resep');
    } finally {
      setCreating(false);
      setUploading(false);
    }
  };

  // ==============================
  // 🔹 UI Rendering
  // ==============================
  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 via-white to-indigo-50 pb-20 md:pb-8">
      {/* Draft Modal */}
      <ConfirmModal
        isOpen={showDraftModal}
        onClose={handleDiscardDraft}
        onConfirm={handleLoadDraft}
        title="Draft Ditemukan"
        message={`Anda memiliki draft yang disimpan ${
          draftTimestamp ? formatDraftTime(draftTimestamp) : ''
        }. Apakah Anda ingin melanjutkan draft tersebut?`}
        confirmText="Muat Draft"
        cancelText="Mulai Baru"
        variant="info"
      />

      {/* Header */}
      <div className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-slate-200 shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-slate-700 hover:text-slate-900 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="font-medium">Kembali</span>
          </button>

          {/* Draft Info */}
          <div className="flex items-center gap-3">
            {draftTimestamp && (
              <div className="hidden md:flex items-center gap-2 text-sm text-slate-500">
                <Save className="w-4 h-4" />
                <span>Tersimpan {formatDraftTime(draftTimestamp)}</span>
              </div>
            )}
            <button
              onClick={handleSaveDraft}
              className="flex items-center gap-2 px-3 py-2 text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
              title="Simpan draft"
            >
              <Save className="w-5 h-5" />
              <span className="hidden md:inline text-sm">Simpan Draft</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Form Section */}
      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* ... (remaining JSX form unchanged for brevity, only formatted similarly) ... */}
      </main>
    </div>
  );
}
