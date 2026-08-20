import ContactPage from "@/components/Contact/ContactPage";
import Footer from "@/components/Home/Footer";

export const metadata = {
  title: "Contact",
  description: "Get in touch with Piyush Sirolia, an AI-powered fullstack developer. Always open to discussing product design work, new opportunities, or just having a chat.",
  openGraph: {
    title: "Contact | Piyush Sirolia",
    description: "Get in touch with Piyush Sirolia, an AI-powered fullstack developer.",
    url: "https://piyushsirolia.vercel.app/contact",
  },
};

export default function Page() {
  return (
    <main className="bg-[#080808]">
      <ContactPage />
      <Footer />
    </main>
  );
}
