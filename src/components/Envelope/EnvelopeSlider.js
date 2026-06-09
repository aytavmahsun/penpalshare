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
import { EnvelopeQueries } from '../../api/queries';
import { toast } from 'react-toastify';
import useWindowDimensions from '../../hooks/useWindowDimensions';

const EnvelopeSlider = () => {
  const { width } = useWindowDimensions();
  // errors
  const [error, setError] = useState('');
  useEffect(() => {
    if (error) {
      toast.error(error);
      setError('');
    }
  }, [error]);

  const { envelope, setEnvelope } = useLetterContext();

  const { loading, data } = useQuery(EnvelopeQueries.GET(), {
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
    if (!loading && data?.Envelopes) {
      setEnvelope(
        data.Envelopes.find(
          (envelope) => !envelope.is_premium && envelope.is_active
        )
      );
    }
  }, [loading, data, setEnvelope]);

  // function to break array into arrays of multiple arrays
  const splitArray = (array, size) => {
    const result = [];
    let index = 0;
    while (index < array.length) {
      result.push(array.slice(index, (index += size)));
    }
    return result;
  };

  const splittedData = splitArray(data?.Envelopes || [], 15);

  return (
    <CarouselProvider
      naturalSlideWidth={100}
      naturalSlideHeight={width < 768 ? 120 : 40}
      totalSlides={splittedData.length}
      className="mt-4 w-full"
    >
      <Slider>
        {splittedData.map((envelopes, index) => (
          <Slide index={index}>
            <div className="grid h-full w-full grid-cols-3 grid-rows-5 gap-2 md:grid-cols-5 md:grid-rows-3">
              {envelopes.map((env) => (
                <div
                  className={` h-full w-full p-1 transition ${
                    env._id === envelope?._id ? 'bg-textMuted/20' : ''
                  } 
                  ${
                    env.is_premium
                      ? 'opacity-85 cursor-not-allowed'
                      : 'cursor-pointer'
                  }
                  `}
                  title={
                    env.is_premium ? 'Premium Envelope' : 'Select Envelope'
                  }
                  key={env._id}
                  onClick={() => {
                    if (!env.is_premium) {
                      setEnvelope(env);
                    }
                  }}
                >
                  <img
                    src={env.envelope}
                    alt={env.name}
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

export default EnvelopeSlider;
