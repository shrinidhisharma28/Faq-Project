import { useState } from "react";

import FAQAccordion from "./FAQAccordion";

function FAQCategory({ category, faqs }) {

  const [openId, setOpenId] = useState(null);

  const handleToggle = (id) => {

    if (openId === id) {
      setOpenId(null);
    } else {
      setOpenId(id);
    }

  };

  return (

    <div
      id={category}
      className="mb-14 scroll-mt-24"
    >

      <h2 className="text-3xl font-bold text-blue-700 mb-6 border-b-2 border-blue-200 pb-3">
        {category}
      </h2>

      <div className="space-y-4">

        {faqs.map((faq) => (

          <FAQAccordion
            key={faq.id}
            faq={faq}
            isOpen={openId === faq.id}
            onClick={() => handleToggle(faq.id)}
          />

        ))}

      </div>

    </div>
  );
}

export default FAQCategory;