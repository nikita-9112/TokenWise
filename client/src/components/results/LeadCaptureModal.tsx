
import { useState } from "react";
import {
  submitLead,
  type CreateLeadInput,
} from "../../services/lead.service";

interface LeadCaptureModalProps {
  publicId: string;
  onClose: () => void;
}

function LeadCaptureModal({
  publicId,
  onClose,
}: LeadCaptureModalProps) {
  const [email, setEmail] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [role, setRole] = useState("");
  const [monthlySpendBand, setMonthlySpendBand] =
  useState<CreateLeadInput["monthlySpendBand"] | "">("");
  const [consentToContact, setConsentToContact] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await submitLead({
        publicId,
        email: email.trim(),
        companyName: companyName.trim() || undefined,
        role: role.trim() || undefined,
        monthlySpendBand: monthlySpendBand || undefined,
        consentToContact,
      });

      setSuccess(true);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4 py-6"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget && !loading) onClose();
      }}
    >
      <div className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-xl sm:p-8">
        <button
          type="button"
          onClick={onClose}
          disabled={loading}
          className="absolute right-5 top-5 text-xl text-slate-400 hover:text-slate-700"
          aria-label="Close"
        >
          ×
        </button>

        {success ? (
          <div className="py-8 text-center">
            <div className="text-4xl">✓</div>
            <h2 className="mt-4 text-xl font-bold text-slate-900">
              Details submitted!
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Thank you for sharing your details.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 rounded-xl bg-emerald-600 px-6 py-3 text-sm font-semibold text-white hover:bg-emerald-700"
            >
              Close
            </button>
          </div>
        ) : (
          <>
            <h2 className="text-xl font-bold text-slate-900">
              Get Report Updates
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Enter your details to receive your report link.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Email address *
                </label>
                <input
                  type="email"
                  required
                  maxLength={254}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Company name
                </label>
                <input
                  type="text"
                  maxLength={150}
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="Your company"
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Your role
                </label>
                <input
                  type="text"
                  maxLength={100}
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  placeholder="e.g. Developer, Founder"
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Monthly AI spend (USD)
                </label>
                <select
                  value={monthlySpendBand}
                  onChange={(e) =>
                    setMonthlySpendBand(
                      e.target.value as CreateLeadInput["monthlySpendBand"]
                    )
                  }
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-emerald-500"
                >
                  <option value="">Select spend range</option>
                  <option value="under_50">Under $50</option>
                  <option value="50_500">$50 – $500</option>
                  <option value="500_1000">$500 – $1,000</option>
                  <option value="1000_5000">$1,000 – $5,000</option>
                  <option value="5000_plus">$5,000+</option>
                </select>
              </div>

              <label className="flex items-start gap-3 text-sm text-slate-600">
                <input
                  type="checkbox"
                  checked={consentToContact}
                  onChange={(e) => setConsentToContact(e.target.checked)}
                  className="mt-1 accent-emerald-600"
                />
                <span>
                  I agree to receive updates and be contacted about TokenWise.
                  (Optional)
                </span>
              </label>

              {error && (
                <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-xl bg-emerald-600 px-5 py-3 font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Submitting..." : "Submit Details"}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

export default LeadCaptureModal;
