import {
  CarouselProvider,
  Slider,
  Slide,
  DotGroup,
  Dot,
} from 'pure-react-carousel';
import 'pure-react-carousel/dist/react-carousel.es.css';
import useWindowDimensions from '../../hooks/useWindowDimensions';

const InterestsSlider = ({ interests }) => {
  const { width } = useWindowDimensions();
  // function to break array into arrays of multiple arrays
  const splitArray = (array, size) => {
    const result = [];
    let index = 0;
    while (index < array.length) {
      result.push(array.slice(index, (index += size)));
    }
    return result;
  };

  const splittedData = splitArray(interests || [], width < 768 ? 4 : 7);

  return (
    <CarouselProvider
      naturalSlideWidth={100}
      naturalSlideHeight={30}
      totalSlides={splittedData.length}
      className="mt-2 w-full"
    >
      <Slider className="focus:outline-none">
        {splittedData.map((interests, index) => (
          <Slide index={index}>
            <div className="flex h-full w-full flex-wrap gap-2">
              {interests.map((interest) => (
                <div
                  className={`shadow-tag h-fit w-max rounded-full px-4 py-2 transition`}
                  key={interest._id}
                >
                  {interest.name}
                </div>
              ))}
            </div>
          </Slide>
        ))}
      </Slider>

      <DotGroup
        className="mt-3 flex justify-center gap-2"
        renderDots={(props) => {
          return [...new Array(props.totalSlides)].map((_, index) => (
            <Dot slide={index} key={index}>
              <div
                aria-hidden="true"
                className={` h-2 w-2 rounded-full transition ${
                  props.currentSlide === index
                    ? 'bg-orange'
                    : 'bg-textMuted hover:bg-text'
                }`}
              />
              <span className="sr-only">Carousel Slide {index + 1}</span>
            </Dot>
          ));
        }}
      ></DotGroup>
    </CarouselProvider>
  );
};

export default InterestsSlider;
