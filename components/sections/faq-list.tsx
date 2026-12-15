import { JsonLd } from "@/components/seo/json-ld";
import { Card } from "@/components/ui/card";
import { Section } from "@/components/ui/section";
import { faqSchema } from "@/lib/seo";

type FaqItem = string | { question: string; answer: string };

type FaqListProps = {
  title?: string;
  items: FaqItem[];
};

const getDiyAnswer = (question: string) =>
  `For "${question.replace(/\?$/, "")}", start with safe basics: check power and settings, inspect visible filters or vents, and reset the appliance if your model supports it. If the issue continues or involves electrical, gas, or water leakage risks, book professional service to avoid further damage.`;

/**
 * Every answer is shown in full, not folded away. Search engines and AI assistants
 * often skip text that is hidden until a click, so a folded answer may never be quoted.
 */
export function FaqList({ title = "DIY Fixes for Common Problems", items }: FaqListProps) {
  const normalized = items.map((item) =>
    typeof item === "string" ? { question: item, answer: getDiyAnswer(item) } : item,
  );

  return (
    <Section className="py-10 md:py-16">
      <JsonLd data={faqSchema(normalized)} />
      <h2 className="mb-7 text-center text-3xl font-extrabold text-[#3b2b0f] md:text-4xl">
        {title}
      </h2>
      <Card className="p-0">
        {normalized.map((item, index) => (
          <div key={item.question} className="border-b border-[#f1dfab] px-4 py-4 last:border-0">
            <h3 className="text-sm font-semibold text-[#5f4714]">
              {index + 1}. {item.question}
            </h3>
            <p className="mt-2 text-sm leading-7 text-[#7e6b45]">{item.answer}</p>
          </div>
        ))}
      </Card>
    </Section>
  );
}
