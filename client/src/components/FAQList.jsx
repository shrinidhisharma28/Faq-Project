import FAQCategory from "./FAQCategory";

function FAQList({ faqs, searchTerm }) {

  const filteredFAQs = faqs.filter((faq) =>
    faq.question.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const groupedFAQs = filteredFAQs.reduce((groups, faq) => {

    if (!groups[faq.category]) {
      groups[faq.category] = [];
    }

    groups[faq.category].push(faq);

    return groups;

  }, {});

  return (

    <div>

      {Object.entries(groupedFAQs).map(([category, items]) => (

        <FAQCategory
          key={category}
          category={category}
          faqs={items}
        />

      ))}

    </div>
  );
}

export default FAQList;