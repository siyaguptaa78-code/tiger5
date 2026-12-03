'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQItem } from '@/types/tiger';

export function HomeFAQ({ faqs }: { faqs: FAQItem[] }) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="faq-list">
      {faqs.map((faq, idx) => {
        const isOpen = openFaq === idx;
        return (
          <div key={faq.question} className="faq-item clay-card">
            <button
              type="button"
              className="faq-trigger"
              onClick={() => setOpenFaq(isOpen ? null : idx)}
              aria-expanded={isOpen}
            >
              <span>{faq.question}</span>
              <ChevronDown
                size={20}
                style={{
                  transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                  transition: 'transform 0.2s',
                }}
              />
            </button>
            {isOpen && <p className="faq-answer">{faq.answer}</p>}
          </div>
        );
      })}
    </div>
  );
}
