import Top from './components/Top/Top';
import Search from './components/Search/Search';
import Banner from './components/Banner';
import Services from './components/Services/Services';

function App() {

  /*
    Пример данных
  */
  const newsItems = [
    {
      image: '/icons.svg',
      text: '',
      link: ''
    },
    {
      image: '/icons.svg',
      text: '',
      link: ''
    }
  ];

  const categories = [
    { name: '', link: '' },
    { name: '', link: '' }
  ];

  const tvSchedule = {
    schedule: [
      { name: '', time: '', programTitle: '' },
      { name: '', time: '', programTitle: '' },

    ]
  };

  const weatherData = {
    name: '',
    image: '/icons.svg',
    temperature: 0,
    morningTemp: 0,
    eveningTemp: 0
  };

  const advertisingData = {
    image: '/icons.svg',
    title: '',
    text: ''
  };

  /*
    Основные компоненты
  */
  return (
    <div>
      <Top
        title=""
        date=""
        newsItems={newsItems}
        advertising={advertisingData}
      />
      <Search
        categories={categories}
        banner="/icons.svg"
        placeholder="Search"
        onSearch={() => {}}
      />
      <Banner image="/icons.svg" />
      <Services
        weather={weatherData}
        tvSchedule={tvSchedule}
      />
    </div>
  );
}

export default App;