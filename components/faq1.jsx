import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const Faq1 = ({
  heading = "Frequently asked questions",

  items = [
    {
      id: "faq-1",
      question: "What is Incoggo?",
      answer:
        "Incoggo is a university-exclusive platform where students can post, chat, and connect anonymously with their peers.",
    },
    {
      id: "faq-2",
      question: "How is it different from other social apps?",
      answer:
        "Unlike typical apps, Incoggo keeps everything campus-only and anonymous. No outside users, no judgment — just students from your uni. Exclusive Groups for batches like SE 2025 , CS 2024 etc.",
    },
    {
      id: "faq-3",
      question: "Do I need to create an account?",
      answer:
        "You only need to sign in with your university email. No separate sign-up required.",
    },
    {
      id: "faq-4",
      question: "Can people know who I am?",
      answer:
        "Nope! Your identity stays hidden unless you choose to reveal it in a chat. Posts and comments are anonymous by default.",
    },
    {
      id: "faq-5",
      question: "Who can use Incoggo?",
      answer:
        "Only students from your university (Air University for now) can access Incoggo, ensuring a safe and closed community.",
    },
    {
      id: "faq-6",
      question: "Is my data safe?",
      answer:
        "Absolutely. Incoggo does not store personal identifiers with your posts or messages. Privacy is our top priority.",
    },
    {
      id: "faq-7",
      question: "Can I chat with someone privately?",
      answer:
        "Yes! You can send anonymous direct messages. Both of you stay incognito until you decide otherwise.",
    },
  ]
}) => {
  return (
    <section className="mx-auto">
      <div className="container max-w-3xl mx-auto">
        <h1 className="mb-4 text-3xl font-semibold md:mb-11 md:text-4xl">
          {heading}
        </h1>
        <Accordion type="single" collapsible>
          {items.map((item, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger className="font-semibold hover:no-underline">
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export { Faq1 };
