import React from 'react';
import './App.css';
import Travel from './pages/Travel';
import Navbar from './components/Navbar';
function App() {
  const data = [
    {
      imageUrl: "https://scrimba.com/links/travel-journal-norway-image-url",
      country: "Norway",
      title: "Geirangerfjord",
      date: "01 Oct, 2024 – 18 Nov, 2024",
      description:
        "The Geiranger Fjord is a fjord in the Sunnmøre region of Møre og Romsdal county, Norway."
    },
    {
      imageUrl: "https://scrimba.com/links/travel-journal-australia-image-url",
      country: "Australia",
      title: "Sydney Opera House",
      date: "27 May, 2023 – 8 Jun, 2023",
      description:
        "The Sydney Opera House is a multi-venue performing arts centre in Sydney."
    },
    {
      imageUrl: "https://scrimba.com/links/travel-journal-japan-image-url",
      country: "Japan",
      title: "Fuji",
      date: "12 Jan, 2023 – 24 Jan, 2023",
      description:
        "Mount Fuji is the tallest mountain in Japan, standing at 3,776 meters."
    }
  ];
  return (
    <>
      <div >
      <Navbar />
      {data.map((item, index) => (
        <Travel className="cards-container" key={index} {...item} />
      ))}
    </div>
    </>
  );
}

export default App;
