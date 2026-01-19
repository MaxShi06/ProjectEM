interface GalleryCard {
  img: string;
  title: string;
  text: string;
}

const cards: GalleryCard[] = [
  {
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTrkLgbJZxpIJsQd_Ok_gngDj12OOQ6Yme6mQ&s",
    title: "Стильний байк",
    text: "Міцний та легкий, готовий до трюків."
  },
  {
    img: "https://cdn.pixabay.com/photo/2013/03/27/12/30/bmx-97093_1280.jpg",
    title: "Трюки на максимум",
    text: "Мануали, барспіни та високий адреналін."
  },
  {
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTnuBKF5KNqEBoViT0cy6amUiaoyCGQNMi_gA&s",
    title: "Дроп та стрит",
    text: "Високі дропи та круті трюки на вулиці."
  }
];

const Gallery: React.FC = () => {
  return (
    <section className="gallery">
      <h2>Наші байки та трюки</h2>

      <div className="gallery-grid">
        {cards.map((card, index) => (
          <div className="gallery-card" key={index}>
            <img src={card.img} alt={card.title} />
            <h3>{card.title}</h3>
            <p>{card.text}</p>
            <button>Детальніше</button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Gallery;
