interface NewsItemProps {
  image: string;
  text: string;
  link: string;
}

const NewsItem: React.FC<NewsItemProps> = ({ image, text, link }) => {
  /*
    Новость
  */
  return (
    <div>
      <img src={image} alt="" />
      <a href={link}>{text}</a>
    </div>
  );
};

export default NewsItem;