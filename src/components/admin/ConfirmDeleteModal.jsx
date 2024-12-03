// components/admin/ConfirmDeleteModal.jsx

import { useTranslations } from "next-intl";

export default function ConfirmDeleteModal({ onClose, onConfirm, message }) {
  const t = useTranslations('common.deleteModal')
  return (
    <div className="flex items-center justify-center bg-opacity-50">
      <div className="bg-white rounded-lg max-w-sm w-full p-2">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">{t('title')}</h2>
        <p className="text-gray-600 mb-6">{t('message', { name: message })}</p>
        <div className="flex justify-end space-x-4">
          <button
            className="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300"
            onClick={onClose}
          >
            {t('cancelButton')}
          </button>
          <button
            className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
            onClick={onConfirm}
          >
            {t('okButton')}
          </button>
        </div>
      </div>
    </div>
  );
}
