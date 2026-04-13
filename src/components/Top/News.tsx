import NewsItem from './NewsItem';

interface NewsProps {
  title: string;
  date: string;
  newsItems: Array<{
    image: string;
    text: string;
    link: string;
  }>;
}

const News: React.FC<NewsProps> = ({ title, date, newsItems }) => {
  /*
    Новостной блок
  */
  return (
    <div>
      <h2>{title}</h2>
      <p>{date}</p>
      <div>
        {newsItems.map((item, index) => (
          <NewsItem key={index} {...item} />
        ))}
      </div>
    </div>
  );
};

export default News;