import { useEffect, useState } from "react";

function Sidebar({ categories }) {

  const [activeCategory, setActiveCategory] = useState("");

  useEffect(() => {

    const handleScroll = () => {

      let current = "";

      categories.forEach((category) => {

        const section = document.getElementById(category);

        if (section) {

          const rect = section.getBoundingClientRect();

          if (rect.top <= 150) {
            current = category;
          }

        }

      });

      setActiveCategory(current);

    };

    window.addEventListener("scroll", handleScroll);

    return () =>
      window.removeEventListener("scroll", handleScroll);

  }, [categories]);

  return (

    <div className="sticky top-6">

      <h2 className="text-2xl font-bold mb-5 text-blue-700">
        Categories
      </h2>

      <div className="space-y-3">

        {categories.map((category) => (

          <a
            key={category}
            href={`#${category}`}
            className={`
              block px-4 py-3 rounded-lg shadow transition

              ${
                activeCategory === category
                  ? "bg-blue-600 text-white"
                  : "bg-white hover:bg-blue-100"
              }
            `}
          >
            {category}
          </a>

        ))}

      </div>

    </div>
  );
}

export default Sidebar;