import Header from "./components/Header";
import Gallery from "./components/Gallery";

const App: React.FC = () => {
  return (
    <div className="page">
      <Header />
      <main className="main">
        <div className="container">
          <Gallery />
        </div>
      </main>
    </div>
  );
};

export default App;
