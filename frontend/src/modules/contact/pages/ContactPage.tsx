import { Clock, Mail, MapPin } from "lucide-react";

import { PageBanner } from "@/layouts/components/PageBanner";
import { useGetFaqsQuery } from "@/modules/faq/faqApi";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/shared/components/ui/accordion";
import { Skeleton } from "@/shared/components/ui/skeleton";
import { ContactForm } from "../components/ContactForm";

const INFO = [
  { icon: Mail, label: "E-poçt", value: "info@norsklaer.az" },
  { icon: MapPin, label: "Ünvan", value: "Bakı, Azərbaycan" },
  { icon: Clock, label: "Cavab müddəti", value: "1–2 iş günü" },
];

export function ContactPage() {
  const { data: faqs, isLoading } = useGetFaqsQuery();

  return (
    <>
      <PageBanner
        title="Əlaqə"
        description="Sualınız, təklifiniz və ya yeni kurs ideyanız var? Bizə yazın."
        crumbs={[{ label: "Əlaqə" }]}
      />

      <section className="container mx-auto grid gap-8 px-4 py-12 lg:grid-cols-3">
        <div className="space-y-4">
          {INFO.map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex items-center gap-4 rounded-xl bg-secondary p-4">
              <span className="flex size-11 items-center justify-center rounded-lg bg-background text-brand">
                <Icon className="size-5" />
              </span>
              <div>
                <p className="text-xs text-muted-foreground">{label}</p>
                <p className="font-medium">{value}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="rounded-2xl border bg-card p-6 lg:col-span-2">
          <h2 className="mb-5 text-xl font-bold">Mesaj göndərin</h2>
          <ContactForm />
        </div>
      </section>

      <section className="bg-secondary/50 py-12">
        <div className="container mx-auto max-w-3xl px-4">
          <h2 className="mb-2 text-2xl font-bold">Tez-tez verilən suallar</h2>
          <p className="mb-6 text-muted-foreground">Cavabınızı burada tapa bilərsiniz.</p>
          {isLoading && <Skeleton className="h-48 w-full rounded-xl" />}
          {faqs && faqs.length > 0 && (
            <Accordion type="single" collapsible className="rounded-xl bg-background px-5">
              {faqs.map((faq) => (
                <AccordionItem key={faq._id} value={faq._id}>
                  <AccordionTrigger className="text-base">{faq.question}</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          )}
          {faqs?.length === 0 && <p className="text-muted-foreground">Hələ sual əlavə olunmayıb.</p>}
        </div>
      </section>
    </>
  );
}
