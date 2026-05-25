// FAQList.tsx
import React from "react";

export default function FAQList({ faqs }: { faqs: ReadonlyArray<{ question: string; answer: string }> }) {
  return (
    <div className="mt-12">
      <h2 className="text-2xl font-bold mb-6 text-green-700">Frequently Asked Questions</h2>
      <div className="space-y-4">
        {faqs.map((faq, idx) => (
          <div key={idx} className="bg-zinc-100 dark:bg-zinc-800 rounded-lg p-4 shadow">
            <h4 className="font-semibold text-lg mb-2">{faq.question}</h4>
            <p className="text-gray-700 dark:text-gray-300">{faq.answer}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
