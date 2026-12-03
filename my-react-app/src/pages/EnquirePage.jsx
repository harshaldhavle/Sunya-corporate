import { ArrowLeft } from 'lucide-react';
import ContactSection from '../components/ContactSection';
import { SITE_META } from '../data/corporateData';

export default function EnquirePage({ onNavigate }) {
  return (
    <div className="bg-[#F8FAFC] animate-page-in min-h-[calc(100vh-4rem)] pt-12 pb-12 sm:pt-14 sm:pb-16">
      <div className="page-container mb-2">
        <button
          type="button"
          onClick={() => onNavigate('/')}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#64748b] hover:text-[#111827] cursor-pointer transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to {SITE_META.programTitle}
        </button>
      </div>
      <ContactSection standalone />
    </div>
  );
}
