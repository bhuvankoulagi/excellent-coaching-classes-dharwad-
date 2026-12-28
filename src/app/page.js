import Link from "next/link";
import Navbar from "@/components/common/Navbar";
import Hero from "@/components/home/Hero";
import Features from "@/components/home/Features";
import StudentFeatures from "@/components/home/StudentFeatures";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import IntegrationSection from "@/components/home/IntegrationSection";
import Testimonials from "@/components/home/Testimonials";
import Footer from "@/components/common/Footer";
import WhatsAppButton from "@/components/common/WhatsAppButton";
import HomePopup from "@/components/home/HomePopup";

export const metadata = {
  title: "Sainik School & Navodaya Coaching Classes in Dharwad",
  description:
    "Excellent Coaching Classes, Dharwad prepares Class 4 and Class 5 students for Sainik School (AISSEE), Navodaya (JNVST), Morarji Desai and Muddenahalli entrance exams. Regular and vacation batches, weekly tests. Call +91 9538001300.",
  alternates: {
    canonical: "/",
  },
};

const faqs = [
  {
    question:
      "Which entrance exams does Excellent Coaching Classes, Dharwad prepare students for?",
    answer:
      "Sainik School (AISSEE), Navodaya Vidyalaya (JNVST), Morarji Desai and Muddenahalli residential school entrance examinations, along with the foundation those exams are built on.",
  },
  {
    question: "Which classes or grades are taught at Excellent Coaching Classes, Dharwad?",
    answer:
      "Class 4 and Class 5, for boys and girls. Both are entrance years for Sainik School and Navodaya Vidyalaya, so the coaching starts at that level.",
  },
  {
    question: "Is there a vacation batch as well as a regular batch?",
    answer:
      "Yes. There is a 12-month regular batch and a 2-month vacation batch. Both cover the same entrance exam syllabus, with weekly examinations and weekly monitoring of each student's improvement.",
  },
  {
    question: "Where is Excellent Coaching Classes in Dharwad?",
    answer:
      "At Laxmeshwar Garden, Bharati Nagar, Dharwad, Karnataka.",
  },
  {
    question: "How do I contact the coaching classes or join a batch?",
    answer:
      "Call or WhatsApp +91 9538001300, or send an enquiry through the contact page. You can also walk in to the Bharati Nagar centre in Dharwad.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

export default function Home() {
  return (
    <main className="min-h-screen">
      <HomePopup />
      <Navbar />
      <Hero />
      <Features />
      <StudentFeatures />
      <WhyChooseUs />

      <section className="bg-[#F8EBD3]/40 py-14">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <h2 className="text-3xl font-bold tracking-tight text-black sm:text-4xl leading-tight">
            Coaching classes in Dharwad for Sainik School and Navodaya entrance exams
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-gray-800">
            Excellent Coaching Classes is a coaching institute in Dharwad, Karnataka that
            prepares Class 4 and Class 5 students for entrance examinations: Sainik School
            (AISSEE), Navodaya Vidyalaya (JNVST), Morarji Desai and Muddenahalli residential
            schools. Classes run at Laxmeshwar Garden, Bharati Nagar, Dharwad, in a 12-month
            regular batch and a 2-month vacation batch, with weekly examinations and weekly
            monitoring of each student&apos;s improvement.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div>
              <h3 className="text-lg font-bold text-[#941932]">Which exams the coaching covers</h3>
              <p className="mt-2 text-gray-800 leading-relaxed">
                Sainik School (AISSEE), Navodaya Vidyalaya (JNVST), Morarji Desai and
                Muddenahalli residential school entrance examinations, for Class 4 and Class 5
                students, boys and girls.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-bold text-[#941932]">Batch formats</h3>
              <p className="mt-2 text-gray-800 leading-relaxed">
                A 12-month regular batch and a 2-month vacation batch, both with weekly
                examinations, monthly tests and weekly monitoring of improvement.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-bold text-[#941932]">Where it is</h3>
              <p className="mt-2 text-gray-800 leading-relaxed">
                Laxmeshwar Garden, Bharati Nagar, Dharwad, Karnataka, with a city-centre
                campus and separate residential and non-residential facilities.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-bold text-[#941932]">How to join</h3>
              <p className="mt-2 text-gray-800 leading-relaxed">
                Call or WhatsApp +91 9538001300, or send an enquiry from the{" "}
                <Link href="/contact" className="font-semibold text-[#941932] underline">
                  contact page
                </Link>
                . Fees and batch timings are shared on call.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <h2 className="text-3xl font-bold tracking-tight text-black sm:text-4xl">
            Questions parents ask before joining
          </h2>
          <div className="mt-8 space-y-6">
            {faqs.map((item) => (
              <div key={item.question} className="border-l-4 border-[#941932]/30 pl-5">
                <h3 className="text-lg font-bold text-black">{item.question}</h3>
                <p className="mt-2 text-gray-800 leading-relaxed">{item.answer}</p>
              </div>
            ))}
          </div>
          <p className="mt-10 text-gray-800">
            Popular pages:{" "}
            <Link href="/best-coaching-classes-in-dharwad" className="font-semibold text-[#941932] underline">
              best coaching classes in Dharwad
            </Link>
            ,{" "}
            <Link href="/sainik-school-coaching-in-dharwad" className="font-semibold text-[#941932] underline">
              Sainik School coaching
            </Link>
            ,{" "}
            <Link href="/navodaya-coaching-in-dharwad" className="font-semibold text-[#941932] underline">
              Navodaya coaching
            </Link>{" "}
            and{" "}
            <Link href="/class-4-and-5-entrance-coaching-dharwad" className="font-semibold text-[#941932] underline">
              Class 4 and Class 5 entrance coaching
            </Link>
            .
          </p>
          <p className="mt-4 text-gray-800">
            See the{" "}
            <Link href="/courses" className="font-semibold text-[#941932] underline">
              courses and batch details
            </Link>{" "}
            or read{" "}
            <Link href="/about" className="font-semibold text-[#941932] underline">
              about the institute
            </Link>
            .
          </p>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <IntegrationSection />
      <Testimonials />
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
