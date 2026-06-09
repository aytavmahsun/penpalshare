import { useState, useEffect } from 'react';
import { useLetterContext } from '../contexts/LetterContext';
import { useQuery } from '@apollo/client';
import { StampQueries } from '../api/queries';
import { toast } from 'react-toastify';
import StampSlider from '../components/Stamp/StampSlider';
import { useNavigate } from 'react-router-dom';

const Stamp = () => {
  const navigate = useNavigate();
  // errors
  const [error, setError] = useState('');
  useEffect(() => {
    if (error) {
      toast.error(error);
      setError('');
    }
  }, [error]);

  const {
    envelope,
    stamp,
    setStamp,
    sendLetter,
    sendLoading,
    sendError,
    sendData,
    receiver,
  } = useLetterContext();
  useEffect(() => {
    if (!sendLoading && sendError) {
      setError(sendError.message);
    }
  }, [sendLoading, sendError]);
  useEffect(() => {
    if (!sendLoading && sendData) {
      navigate('/complete');
    }
  }, [sendLoading, sendData, navigate]);

  const { loading, data } = useQuery(StampQueries.GET(), {
    onError: (e) => {
      setError('Could not fetch data. ' + e.message);
    },
  });
  useEffect(() => {
    if (!loading && data?.Stamps) {
      setStamp(
        data.Stamps.find((stamp) => !stamp.is_premium && stamp.is_active)
      );
    }
  }, [loading, data, setStamp]);

  // send letter

  return (
    <div className="xs:px-8 mx-auto flex max-w-2xl flex-1 flex-col items-center rounded px-4 pt-3 sm:px-28 sm:pb-4 md:px-20 lg:max-w-3xl">
      <h1 className="text-text mt-7 text-center text-lg font-bold">Stamp</h1>

      <div className="relative mt-4 w-72">
        <h2 className="text-text absolute top-0 left-0 m-2 text-xs">
          To: {receiver.user_pin}
        </h2>
        <img src={envelope?.envelope} alt="" className="h-full w-full" />
        <div className="absolute top-0 right-0 mt-4 mr-4 w-16">
          <img src={stamp?.stamp} alt="" className="h-full w-full" />
        </div>
      </div>

      <p className="text-textMuted mt-4 text-justify text-sm">
        We only share your ID, Country, Languages and Biography if you filled
        it. All other information will stay confidential. *If you are the
        receiver, sender may predict your age range and gender due to his/her
        matching preferences.
      </p>

      <StampSlider />

      <button
        className="text-lightGray ring-primary bg-primary mt-auto mb-6 w-full min-w-[326px] rounded py-6 px-6 text-center text-lg font-semibold focus:border-none focus:outline-none focus:ring-1 focus:ring-offset-1 disabled:opacity-50 md:mb-0 md:w-auto md:px-24"
        onClick={() => {
          sendLetter();
        }}
        disabled={sendLoading}
      >
        {sendLoading ? 'Sending...' : 'Send'}
      </button>
    </div>
  );
};

export default Stamp;
