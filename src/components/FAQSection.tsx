'use client';

import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { faqs } from '@/data';
import { ChevronDown, ChevronUp } from 'lucide-react';

export function FAQSection() {
  const [openFAQ, setOpenFAQ] = useState<string | null>(null);

  const toggleFAQ = (id: string) => {
    setOpenFAQ(openFAQ === id ? null : id);
  };

  return (
    <div className="space-y-4">
      {faqs.map((faq) => (
        <Card key={faq.id} className="overflow-hidden">
          <CardContent className="p-0">
            <button
              className="w-full p-6 text-left flex items-center justify-between hover:bg-muted/50 transition-colors"
              onClick={() => toggleFAQ(faq.id)}
            >
              <h3 className="font-semibold text-lg">{faq.question}</h3>
              {openFAQ === faq.id ? (
                <ChevronUp className="h-5 w-5 text-muted-foreground" />
              ) : (
                <ChevronDown className="h-5 w-5 text-muted-foreground" />
              )}
            </button>
            {openFAQ === faq.id && (
              <div className="px-6 pb-6">
                <div className="border-t pt-4">
                  <p className="text-muted-foreground leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
