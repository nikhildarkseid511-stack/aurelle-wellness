import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

export interface AccordionEntry {
  id?: string;
  question: string;
  answer: string;
  category?: string;
}

interface AccordionProps {
  items: AccordionEntry[];
  allowMultiple?: boolean;
}

export function Accordion({ items, allowMultiple = false }: AccordionProps) {
  const [openIndices, setOpenIndices] = useState<number[]>([0]);
  const prefersReduced = useReducedMotion();

  const toggleIndex = (idx: number) => {
    setOpenIndices((prev) => {
      const isOpen = prev.includes(idx);
      if (allowMultiple) {
        return isOpen ? prev.filter((i) => i !== idx) : [...prev, idx];
      }
      return isOpen ? [] : [idx];
    });
  };

  return (
    <div className="border-t border-espresso/15">
      {items.map((item, idx) => {
        const isOpen = openIndices.includes(idx);
        const panelId = `accordion-panel-${item.id ?? idx}`;
        const buttonId = `accordion-button-${item.id ?? idx}`;

        return (
          <div key={item.id ?? item.question} className="border-b border-espresso/15">
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleIndex(idx)}
                className="flex w-full items-center justify-between gap-6 py-6 text-left transition-colors hover:text-gold cursor-pointer"
              >
                <span className="font-serif text-xl font-normal leading-snug text-espresso sm:text-2xl">
                  {item.question}
                </span>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center border border-espresso/20 text-espresso transition-colors">
                  {isOpen ? (
                    <Minus className="h-3.5 w-3.5" strokeWidth={1.5} />
                  ) : (
                    <Plus className="h-3.5 w-3.5" strokeWidth={1.5} />
                  )}
                </span>
              </button>
            </h3>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={prefersReduced ? { opacity: 1 } : { height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={prefersReduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="pb-6 pr-10 font-sans text-sm font-light leading-relaxed text-espresso-muted sm:text-base">
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
