interface SearchCategoriesProps {
  categories: Array<{ name: string; link: string }>;
}

const SearchCategories: React.FC<SearchCategoriesProps> = ({ categories }) => {
  /*
    Категории поиска
  */
  return (
    <div>
      {categories.map((category, index) => (
        <a key={index} href={category.link}>
          {category.name}
        </a>
      ))}
    </div>
  );
};

export default SearchCategories;