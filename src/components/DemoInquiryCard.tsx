import React, { useState, useEffect } from 'react';
import {
  MessageCircle,
  ShieldCheck,
  CheckCircle2,
  Copy,
  Check,
  ExternalLink,
} from 'lucide-react';
import type { BatchProgram, InstituteConfig } from '../data/instituteData';

interface DemoInquiryCardProps {
  config: InstituteConfig;
  batches: BatchProgram[];
  buildWhatsAppUrl: (message?: string) => string;
}

export function DemoInquiryCard({
  config,
  batches,
  buildWhatsAppUrl,
}: DemoInquiryCardProps) {
  const [studentName, setStudentName] = useState('');
  const [studentClass, setStudentClass] = useState('');
  const [selectedBatch, setSelectedBatch] = useState(batches[0]?.title || '');
  const [error, setError] = useState('');
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [submittedMessage, setSubmittedMessage] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (batches.length > 0) {
      setSelectedBatch(batches[0].title);
    }
  }, [batches]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleanName = studentName.trim();
    const cleanClass = studentClass.trim();

    if (cleanName.length < 2) {
      setError('Please enter the student full name.');
      return;
    }
    if (cleanClass.length < 2) {
      setError('Please enter current class or target exam.');
      return;
    }

    setError('');
    const message = [
      `Hi ${config.name}!`,
      `• Student Name: ${cleanName}`,
      `• Current Class / Target Exam: ${cleanClass}`,
      `• Preferred Batch: ${selectedBatch}`,
      '',
      `Please share the 2026–27 fee brochure and available 3-day free demo class slots in ${config.city}.`,
    ].join('\n');

    const waUrl = buildWhatsAppUrl(message);
    setSubmittedMessage(message);
    setSubmittedUrl(waUrl);

    const link = document.createElement('a');
    link.href = waUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleCopy = async () => {
    if (!submittedMessage) return;
    try {
      await navigator.clipboard.writeText(submittedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      id="book-demo"
      className="bg-white rounded-2xl border border-[#E7E1D5] shadow-xl shadow-slate-900/[0.06] overflow-hidden"
    >
      {/* Warm Coral-Tinted Trial Strip */}
      <div className="bg-[#FFF7ED] border-b border-orange-200/80 px-6 py-3 flex items-center justify-between gap-2">
        <span className="text-xs font-semibold text-[#9A3412] tracking-tight">
          Free 3-Day Classroom Trial · Session 2026–27
        </span>
        <span className="text-xs font-bold text-[#C2410C] tabular-nums-strict whitespace-nowrap shrink-0">
          ₹0 Trial Fee
        </span>
      </div>

      <div className="p-6 sm:p-7">
        <h2 className="text-xl sm:text-2xl font-extrabold text-[#1E293B] tracking-tight leading-snug">
          Book 3-Day Free Demo &amp; Get Fee Brochure
        </h2>
        <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
          Enter student details to receive batch timings and fee card directly on WhatsApp.
        </p>

        <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
          <div>
            <label
              htmlFor="student-name"
              className="block text-xs font-semibold text-[#1E293B] mb-1.5"
            >
              Student Full Name
            </label>
            <input
              id="student-name"
              name="studentName"
              type="text"
              required
              autoComplete="name"
              value={studentName}
              onChange={(e) => {
                setStudentName(e.target.value);
                if (error) setError('');
              }}
              placeholder="e.g., Aarav Sharma"
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8D0C1] bg-[#FDFBF7]/50 text-sm text-[#1E293B] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1E3A8A] focus:border-[#1E3A8A] transition-all"
            />
          </div>

          <div>
            <label
              htmlFor="student-class"
              className="block text-xs font-semibold text-[#1E293B] mb-1.5"
            >
              Current Class / Target Exam
            </label>
            <input
              id="student-class"
              name="studentClass"
              type="text"
              required
              value={studentClass}
              onChange={(e) => {
                setStudentClass(e.target.value);
                if (error) setError('');
              }}
              placeholder="e.g., Class 10 CBSE / JEE 2027 / SSC CGL"
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8D0C1] bg-[#FDFBF7]/50 text-sm text-[#1E293B] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1E3A8A] focus:border-[#1E3A8A] transition-all"
            />
          </div>

          <div>
            <label
              htmlFor="batch-program"
              className="block text-xs font-semibold text-[#1E293B] mb-1.5"
            >
              Select Batch Program
            </label>
            <select
              id="batch-program"
              name="batchProgram"
              value={selectedBatch}
              onChange={(e) => setSelectedBatch(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8D0C1] bg-[#FDFBF7]/50 text-sm font-medium text-[#1E293B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1E3A8A] focus:border-[#1E3A8A] transition-all"
            >
              {batches.map((batch) => (
                <option key={batch.id} value={batch.title}>
                  {batch.title} ({batch.seats})
                </option>
              ))}
            </select>
          </div>

          {error && (
            <p
              role="alert"
              className="text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2"
            >
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full min-h-[48px] bg-gradient-to-b from-[#F97316] to-[#EA580C] hover:from-[#EA580C] hover:to-[#C2410C] active:scale-[0.99] text-white font-bold text-sm px-5 py-3 rounded-xl shadow-md shadow-orange-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="whitespace-nowrap">Send Demo Request on WhatsApp</span>
          </button>
        </form>

        {submittedUrl && (
          <div
            role="status"
            aria-live="polite"
            className="mt-4 rounded-xl bg-[#EFF6FF] border border-blue-200 p-3.5 space-y-2.5"
          >
            <div className="flex items-start gap-2 text-xs text-[#1E293B] font-medium">
              <CheckCircle2 className="h-4 w-4 text-[#1E3A8A] shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                Your pre-filled WhatsApp inquiry for <strong>{selectedBatch}</strong> is ready.
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <a
                href={submittedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-white bg-[#F97316] hover:bg-[#EA580C] px-3 py-2 rounded-lg transition-colors whitespace-nowrap"
              >
                <span>Open WhatsApp</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E293B] bg-white hover:bg-[#FDFBF7] border border-[#D8D0C1] px-3 py-2 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#1E3A8A]" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy Message</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}

        <p className="text-xs text-slate-600 text-center mt-4 flex items-center justify-center gap-1.5">
          <ShieldCheck className="h-4 w-4 text-[#1E3A8A] shrink-0" aria-hidden="true" />
          <span>Direct academic counseling from {config.name}, {config.city}</span>
        </p>
      </div>
    </div>
  );
}
