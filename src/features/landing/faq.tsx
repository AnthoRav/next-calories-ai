import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faq = [
  {
    question: "Does IMSUV work on both desktop and mobile?",
    answer:
      "Yes. On mobile the camera opens directly. On desktop you can drag an image into the dropzone or click to pick a file.",
  },
  {
    question: "How accurate are the calorie estimates?",
    answer:
      "Each detection includes a portion guess and calorie range. You can tweak the numbers before saving them to the dashboard.",
  },
  {
    question: "Can I keep the photo in my history?",
    answer:
      "Every log stores a thumbnail plus the detected items so that future days show both visuals and macro totals.",
  },
  {
    question: "What powers the notifications and confirmations?",
    answer:
      "serverToast sends server-side feedback (success/error) and dialogManager provides confirmations without building dialogs by hand.",
  },
];

export function Faq() {
  return (
    <section
      id="faq"
      className="container flex flex-col gap-8 px-6 py-16 md:flex-row md:items-start"
    >
      <div className="max-w-sm space-y-3">
        <p className="text-sm font-semibold text-primary">FAQ</p>
        <h2 className="text-3xl font-semibold tracking-tight">
          Shipping fast means answering common setup questions early.
        </h2>
        <p className="text-muted-foreground">
          Extend these patterns with auth, analytics, or payments without
          rewriting the plumbing.
        </p>
      </div>

      <Accordion type="single" defaultValue="question-0" className="flex-1">
        {faq.map(({ question, answer }, index) => (
          <AccordionItem key={question} value={`question-${index}`}>
            <AccordionTrigger className="text-left text-base font-medium">
              {question}
            </AccordionTrigger>
            <AccordionContent className="text-sm text-muted-foreground">
              {answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
