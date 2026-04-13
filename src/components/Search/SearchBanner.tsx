interface SearchBannerProps {
  image: string;
}

const SearchBanner: React.FC<SearchBannerProps> = ({ image }) => {
  /*
    Банер сайта
  */
  return (
    <div>
      <img src={image} alt="Search Banner" />
    </div>
  );
};

export default SearchBanner;