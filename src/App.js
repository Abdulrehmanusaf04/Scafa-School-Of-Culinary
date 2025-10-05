import Home from './components/Home_Page/Home';
import './App.css';
// import images from "./data/images";
// import CustomSlider from "./components/ImageSlider/custom.slider";
function App() {
  return (
    <div className="App">
      <Home />
      {/* <CustomSlider>
        {images.map((image, index) => {
          return <img key={index} src={image.imgURL} alt={image.imgAlt} />;
        })}
      </CustomSlider> */}
    </div>
  );
}

export default App;
