import { useState, useEffect } from 'react';
import FullScreenIcon from '../assets/icons/FullScreenIcon';
import ColorSelect from '../components/Write/ColorSelect';
import FontSelect from '../components/Write/FontSelect';
import PaperSelect from '../components/Write/PaperSelect';
import TextArea from '../components/Write/TextArea';
import { useLetterContext } from '../contexts/LetterContext';
import { useNavigate } from 'react-router-dom';
import ErrorPopup from '../components/ErrorPopup';

const CHAR_LIMIT = 528;

const Write = () => {
  const navigate = useNavigate();
  const [fullScreen, setFullScreen] = useState(false);
  const [errorPopup, setErrorPopup] = useState(false);
  const { receiver, text, resetEnvelope, resetStamp } = useLetterContext();
  // reset envelope and stamp on this page first load
  useEffect(() => {
    resetEnvelope();
    resetStamp();
  }, [resetEnvelope, resetStamp]);

  return (
    <div className="xs:px-6 relative mx-auto flex w-full max-w-3xl flex-1 flex-col items-center px-4 pt-2 pb-4 sm:px-10 md:px-16 md:pt-10">
      <div className=" my-4 block h-20 w-20 overflow-hidden rounded-lg md:hidden ">
        <img
          src={receiver.avatar.avatar}
          alt="avatar"
          className="h-full w-full object-cover"
        />
      </div>
      <div className="grid w-full grid-cols-10 items-center justify-center gap-2 px-4 md:grid-cols-3 md:px-10">
        <div className="col-span-3 md:col-span-1">
          <ColorSelect />
        </div>
        <div className="col-span-3 md:col-span-1">
          <PaperSelect />
        </div>
        <div className="col-span-3 md:col-span-1">
          <FontSelect />
        </div>
        <button
          className="text-secondary col-span-1 h-full border-none focus:outline-none md:hidden"
          onClick={() => setFullScreen(!fullScreen)}
        >
          <FullScreenIcon />
        </button>
      </div>
      <TextArea fullScreen={fullScreen} setFullScreen={setFullScreen} />
      <button
        className="text-lightGray ring-primary bg-primary mt-auto w-full rounded py-6 px-6 text-center text-lg font-semibold focus:border-none focus:outline-none focus:ring-1 focus:ring-offset-1 disabled:opacity-50 md:w-auto md:min-w-[326px] md:px-24"
        onClick={() => {
          if (text.length < CHAR_LIMIT) {
            setErrorPopup(true);
            return;
          }

          navigate('/envelope');
        }}
      >
        Prepare to send
      </button>
      <ErrorPopup
        isOpen={errorPopup}
        onClose={() => setErrorPopup(false)}
        errorText="Your message is too short. Please write more."
        buttonText="OK"
      />
    </div>
  );
};

export default Write;
