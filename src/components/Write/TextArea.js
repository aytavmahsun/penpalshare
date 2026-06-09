import { useState, useEffect } from 'react';
import { useLetterContext } from '../../contexts/LetterContext';
import FullScreenIcon from '../../assets/icons/FullScreenIcon';
import { useGoogleFonts, GoogleFontsStatus } from '@flyyer/use-googlefonts';
import { toast } from 'react-toastify';

const TextArea = ({ fullScreen, setFullScreen }) => {
  // errors
  const [error, setError] = useState('');
  useEffect(() => {
    if (error) {
      toast.error(error);
      setError('');
    }
  }, [error]);

  const { paper, color, font, text, setText } = useLetterContext();

  const fontUsed = useGoogleFonts([
    {
      family: font.google_name || 'Roboto',
      styles: ['400', '500'],
    },
  ]);
  useEffect(() => {
    if (fontUsed.status === GoogleFontsStatus.FAILED) {
      setError('Could not load font.');
    }
  }, [fontUsed.status]);

  return (
    <div
      className={`w-full flex-1 overflow-hidden rounded-md ${
        fullScreen
          ? 'absolute inset-0 my-0 md:relative md:my-3.5'
          : 'my-3.5 aspect-[1/1.4142]'
      }`}
    >
      <div className="bg-gray relative h-full w-full">
        {paper ? (
          <img
            src={paper.paper}
            alt="paper"
            className="absolute h-full w-full object-cover"
          />
        ) : null}
        <textarea
          className="absolute inset-0 h-full w-full resize-none bg-transparent p-4 focus:border-0 focus:outline-none md:p-8"
          style={{
            color: color.web,
            fontFamily: font.google_name || 'Roboto',
          }}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Write a longer and detailed letter. Try to be unique, make it interesting and worth to reply."
        />
        <button
          className={`text-secondary absolute right-0 top-0 mt-5 mr-4 border-none p-1 focus:outline-none ${
            fullScreen ? 'md:hidden' : 'hidden'
          }`}
          onClick={() => setFullScreen(false)}
        >
          <FullScreenIcon />
        </button>
      </div>
    </div>
  );
};

export default TextArea;
