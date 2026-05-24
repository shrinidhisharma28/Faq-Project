function FAQAccordion({
  faq,
  isOpen,
  onClick,
}) {

  return (

    <div className="bg-white rounded-xl shadow-md overflow-hidden transition-all duration-300">

      <button
        onClick={onClick}
        className="w-full flex justify-between items-center p-5 text-left hover:bg-blue-50 transition"
      >

        <h3 className="text-lg font-medium text-gray-800">
          {faq.question}
        </h3>

        <span className="text-2xl text-blue-600">
          {isOpen ? "-" : "+"}
        </span>

      </button>

      <div
        className={`
          grid transition-all duration-300 ease-in-out
          ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}
        `}
      >

        <div className="overflow-hidden">

          <div className="px-5 pb-5 border-t text-gray-600">

            <p className="pt-4 leading-7">
              {faq.answer}
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}

export default FAQAccordion;