function FAQSearch({ searchTerm, setSearchTerm }) {

  return (

    <div className="mb-10">

      <input
        type="text"
        placeholder="Search FAQs..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="w-full p-4 rounded-xl border border-gray-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
      />

    </div>

  );
}

export default FAQSearch;