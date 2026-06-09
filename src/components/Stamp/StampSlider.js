import {
  CarouselProvider,
  Slider,
  Slide,
  DotGroup,
  Dot,
} from 'pure-react-carousel';
import 'pure-react-carousel/dist/react-carousel.es.css';

import { useState, useEffect } from 'react';
import { useLetterContext } from '../../contexts/LetterContext';
import { useQuery } from '@apollo/client';
import { StampQueries } from '../../api/queries';
import { toast } from 'react-toastify';
import useWindowDimensions from '../../hooks/useWindowDimensions';

const StampSlider = () => {
  const { width } = useWindowDimensions();
  // errors
  const [error, setError] = useState('');
  useEffect(() => {
    if (error) {
      toast.error(error);
      setError('');
    }
  }, [error]);

  const { stamp, setStamp } = useLetterContext();

  const { loading, data } = useQuery(StampQueries.GET(), {
    onError: (e) => {
      setError('Could not fetch data. ' + e.message);
    },
    variables: {
      filters: {
        is_premium: false,
      },
    },
  });
  useEffect(() => {
    if (!loading && data?.Stamps) {
      setStamp(
        data.Stamps.find((stamp) => !stamp.is_premium && stamp.is_active)
      );
    }
  }, [loading, data, setStamp]);

  // function to break array into arrays of multiple arrays
  const splitArray = (array, size) => {
    const result = [];
    let index = 0;
    while (index < array.length) {
      result.push(array.slice(index, (index += size)));
    }
    return result;
  };

  const splittedData = splitArray(data?.Stamps || [], width < 768 ? 12 : 18);

  return (
    <CarouselProvider
      naturalSlideWidth={100}
      naturalSlideHeight={width < 768 ? 100 : 40}
      totalSlides={splittedData.length}
      className="mt-4 w-full"
    >
      <Slider>
        {splittedData.map((stamps, index) => (
          <Slide index={index}>
            <div className="grid h-full w-full grid-cols-3 grid-rows-4 gap-2 md:grid-cols-6 md:grid-rows-3">
              {stamps.map((stmp) => (
                <div
                  className={` h-full w-full rounded-md p-2.5 transition md:p-1.5 ${
                    stmp._id === stamp?._id ? 'bg-textMuted/20' : ''
                  } 
                  ${
                    stmp.is_premium
                      ? ' opacity-85 cursor-not-allowed'
                      : 'cursor-pointer'
                  }
                  `}
                  title={stmp.is_premium ? 'Premium Stamp' : 'Select Stamp'}
                  key={stmp._id}
                  onClick={() => {
                    if (!stmp.is_premium) {
                      setStamp(stmp);
                    }
                  }}
                >
                  <img
                    src={stmp.stamp}
                    alt={stmp.name}
                    className="h-full w-full object-cover"
                  />
                </div>
              ))}
            </div>
          </Slide>
        ))}
      </Slider>

      <DotGroup
        className="mt-8 mb-4 flex justify-center gap-2"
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

export default StampSlider;
