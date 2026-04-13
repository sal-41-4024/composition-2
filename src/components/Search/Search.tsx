import SearchCategories from './SearchCategories';
import SearchBanner from './SearchBanner';
import SearchInput from './SearchInput';

interface SearchProps {
  categories: Array<{ name: string; link: string }>;
  banner: string;
  placeholder: string;
  onSearch: (query: string) => void;
}

const Search: React.FC<SearchProps> = ({ categories, banner, placeholder, onSearch }) => {
  /*
    Блок поиска
  */
  return (
    <div>
      <SearchCategories categories={categories} />
      <SearchBanner image={banner} />
      <SearchInput placeholder={placeholder} onSearch={onSearch} />
    </div>
  );
};

export default Search;