import React, { useEffect, useState } from 'react';
import { X, MessageSquare, Mail } from 'lucide-react';
import type { PartSpecItem } from '../data/partsCatalog';
import { PartDiagram, colorNameToDiagramVariant } from './PartDiagrams';

interface SpecModalProps {
  part: PartSpecItem | null;
  onClose: () => void;
}

export const SpecModal: React.FC<SpecModalProps> = ({ part, onClose }) => {
  const [selectedFinish, setSelectedFinish] = useState<string>('');

  useEffect(() => {
    if (part) {
      setSelectedFinish(part.colorOptions[0] ?? 'Black');
    }
  }, [part]);

  useEffect(() => {
    if (!part) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [part, onClose]);

  if (!part) return null;

  const smsBody = encodeURIComponent(
    `Hi Rob, I'm interested in ${part.sku} (${part.shortTitle}) in ${selectedFinish}.`
  );
  const mailSubject = encodeURIComponent(`Parts Inquiry: ${part.sku} (${part.shortTitle})`);
  const mailBody = encodeURIComponent(
    `Hi Rob,\n\nI'm inquiring about ${part.sku} (${part.name}) in ${selectedFinish}.\n\nProperty / Location:\nEstimated Quantity:`
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/40 p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="spec-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-white border border-zinc-300 shadow-lg overflow-hidden max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Spec Header Bar */}
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-zinc-200 bg-zinc-50">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-xs font-mono text-zinc-500 tabular-nums">
              <span>{part.sku}</span>
              <span aria-hidden="true">·</span>
              <span>{part.category}</span>
              <span aria-hidden="true">·</span>
              <span>{part.materialDetail}</span>
            </div>
            <h3
              id="spec-modal-title"
              className="mt-1 text-lg font-bold tracking-tight text-zinc-950 font-display"
            >
              {part.name}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close specification sheet"
            className="p-2 text-zinc-600 hover:text-zinc-950 hover:bg-zinc-200/70 transition-colors focus-visible:outline-2 focus-visible:outline-blue-700"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Technical Body */}
        <div className="overflow-y-auto p-6 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-5 gap-6 items-center border border-zinc-200 bg-zinc-50/70 p-4">
            <div className="sm:col-span-3 flex items-center justify-center">
              <PartDiagram
                type={part.diagramType}
                variant={colorNameToDiagramVariant(selectedFinish)}
                className="w-full h-40 max-w-[260px]"
              />
            </div>
            <div className="sm:col-span-2 space-y-3">
              <p className="text-sm text-zinc-800 leading-relaxed">{part.description}</p>
              <div>
                <span className="block text-xs font-mono text-zinc-500 mb-1.5">
                  Available Colors ({part.material})
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {part.colorOptions.map((color) => (
                    <button
                      key={color}
                      type="button"
                      onClick={() => setSelectedFinish(color)}
                      className={`px-2.5 py-1 text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
                        selectedFinish === color
                          ? 'bg-zinc-950 text-white border-zinc-950'
                          : 'bg-white text-zinc-700 border-zinc-300 hover:border-zinc-500'
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Engineering Specs & Pricing Table */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-500 mb-2">
              Engineering Specification &amp; Pricing
            </h4>
            <dl className="divide-y divide-zinc-200 border border-zinc-200 text-sm">
              <div className="grid grid-cols-3 gap-4 px-4 py-2.5">
                <dt className="text-zinc-500 font-medium">Estimated Price</dt>
                <dd className="col-span-2 font-mono font-semibold text-zinc-950 tabular-nums">
                  From ${part.unitPrice.toFixed(2)} / ea · {part.bulkPackQty}-Pack from $
                  {part.bulkPackPrice.toFixed(2)}
                </dd>
              </div>
              <div className="grid grid-cols-3 gap-4 px-4 py-2.5">
                <dt className="text-zinc-500 font-medium">Available Colors</dt>
                <dd className="col-span-2 text-zinc-900">{part.colorOptions.join(', ')}</dd>
              </div>
              <div className="grid grid-cols-3 gap-4 px-4 py-2.5">
                <dt className="text-zinc-500 font-medium">Dimensions</dt>
                <dd className="col-span-2 font-mono text-xs sm:text-sm text-zinc-900 tabular-nums">
                  {part.dimensions}
                </dd>
              </div>
              <div className="grid grid-cols-3 gap-4 px-4 py-2.5">
                <dt className="text-zinc-500 font-medium">Fasteners</dt>
                <dd className="col-span-2 text-zinc-900">{part.fastenerSpec}</dd>
              </div>
              <div className="grid grid-cols-3 gap-4 px-4 py-2.5">
                <dt className="text-zinc-500 font-medium">Structural Design</dt>
                <dd className="col-span-2 text-zinc-900">{part.loadProfile}</dd>
              </div>
              <div className="grid grid-cols-3 gap-4 px-4 py-2.5">
                <dt className="text-zinc-500 font-medium">Common Resort Fit</dt>
                <dd className="col-span-2 text-zinc-900">
                  <ul className="space-y-1">
                    {part.fitsCommonly.map((fit) => (
                      <li key={fit}>· {fit}</li>
                    ))}
                  </ul>
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Footer Direct Contact Actions */}
        <div className="px-6 py-4 border-t border-zinc-200 bg-zinc-50 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="text-xs text-zinc-600 font-mono tabular-nums">
            Delivery or Wailuku area pickup negotiable
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={`mailto:rob@olelohonua.com?subject=${mailSubject}&body=${mailBody}`}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold border border-zinc-300 bg-white text-zinc-900 hover:bg-zinc-100 transition-colors whitespace-nowrap shrink-0"
            >
              <Mail className="w-3.5 h-3.5" />
              Email rob@olelohonua.com
            </a>
            <a
              href={`sms:+18087953235?&body=${smsBody}`}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-blue-700 text-white hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              Text (808) 795-3235
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
