import { useEffect } from 'react';
import { useLetterContext } from '../contexts/LetterContext';
import EnvelopeSlider from '../components/Envelope/EnvelopeSlider';
import { useNavigate } from 'react-router-dom';

const Envelope = () => {
  const navigate = useNavigate();

  const { envelope, resetStamp, receiver } = useLetterContext();
  // reset stamp on this page first load
  useEffect(() => {
    resetStamp();
  }, [resetStamp]);

  return (
    <div className="xs:px-8 mx-auto flex max-w-2xl flex-1 flex-col items-center rounded px-4 pt-3 sm:px-24 sm:pb-4 md:px-20 lg:max-w-3xl lg:px-28">
      <h1 className="text-text mt-7 text-center text-lg font-bold">Envelope</h1>

      <div className="relative mt-4 w-72">
        <h2 className="text-text absolute top-0 left-0 m-2 text-xs">
          To: {receiver.user_pin}
        </h2>
        <img src={envelope?.envelope} alt="" className="h-full w-full" />
      </div>

      <p className="text-textMuted mt-4 text-justify text-sm">
        We only share your ID, Country, Languages and Biography if you filled
        it. All other information will stay confidential. *If you are the
        receiver, sender may predict your age range and gender due to his/her
        matching preferences.
      </p>

      <EnvelopeSlider />

      <button
        className="text-lightGray ring-primary bg-primary mb-6 mt-auto w-full min-w-[326px] rounded py-6 px-6 text-center text-lg font-semibold focus:border-none focus:outline-none focus:ring-1 focus:ring-offset-1 disabled:opacity-50 md:mb-0 md:w-auto md:px-24"
        onClick={() => {
          navigate('/stamp');
        }}
      >
        Choose stamp
      </button>
    </div>
  );
};

export default Envelope;
