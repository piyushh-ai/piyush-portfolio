import ContactPage from "@/components/Contact/ContactPage";
import Footer from "@/components/Home/Footer";

export const metadata = {
  title: "Contact | Piyush Sirolia",
  description: "Get in touch with Piyush Sirolia. Always open to discussing product design work, new opportunities, or just having a chat.",
};

export default function Page() {
  return (
    <main className="bg-[#080808]">
      <ContactPage />
      <Footer />
    </main>
  );
}
