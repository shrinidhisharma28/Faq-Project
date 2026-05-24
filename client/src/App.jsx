import { useEffect, useState } from "react";

import FAQList from "./components/FAQList";
import FAQSearch from "./components/FAQSearch";
import Sidebar from "./components/Sidebar";

import { getFAQs } from "./services/faqAPI";

function App() {

  const [faqs, setFaqs] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {

    const fetchFAQs = async () => {

      try {

        const data = await getFAQs();

        setFaqs(data);

      } catch (error) {

        console.error("Error fetching FAQs:", error);

      }

    };

    fetchFAQs();

  }, []);

  const categories = [...new Set(faqs.map((faq) => faq.category))];

  return (

    <div className="min-h-screen bg-slate-100">

      <div className="max-w-7xl mx-auto px-6 py-10">

        <h1 className="text-5xl font-bold text-center text-blue-700 mb-12">
          VINS Internship FAQ
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">

          <div className="lg:col-span-1">
            <Sidebar categories={categories} />
          </div>

          <div className="lg:col-span-3">

            <FAQSearch
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
            />

            <FAQList
              faqs={faqs}
              searchTerm={searchTerm}
            />

          </div>

        </div>

      </div>

    </div>
  );
}

export default App;