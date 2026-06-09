import { useState, useRef, useEffect } from 'react';
import LoaderIcon from '../../assets/icons/LoaderIcon';
import ErrorPopup from '../ErrorPopup';

const idLength = 6;

const IdForm = ({ onSubmit, loading, haveError }) => {
  const [error, setError] = useState('');
  const [id, setId] = useState([...Array(idLength)].map(() => ''));
  const [touched, setTouched] = useState(false);
  const inputRefsRef = useRef(null);
  if (!inputRefsRef.current) {
    inputRefsRef.current = [...Array(idLength)].map(() => ({ current: null }));
  }
  const inputRefs = inputRefsRef.current;
  const buttonRef = useRef(null);

  useEffect(() => {
    if (haveError) {
      setId([...Array(idLength)].map(() => ''));
    }
  }, [haveError]);

  const handleFocus = (charNumber) => (e) => {
    setTouched(true);
    if (charNumber !== 0 && !id[charNumber - 1]) {
      inputRefs[charNumber - 1].current.focus();
    } else if (charNumber + 1 < idLength && id[charNumber]) {
      inputRefs[charNumber + 1].current.focus();
    }
  };

  const handleChange = (charNumber) => (e) => {
    // if value is not empty and either a number or a letter
    if (e.target.value && /^[0-9a-zA-Z]*$/.test(e.target.value)) {
      // if value is a letter do uppercase
      if (e.target.value.length === 1 && /[a-z]/.test(e.target.value)) {
        e.target.value = e.target.value.slice(-1).toUpperCase();
      }

      const newId = [...id];
      newId[charNumber] =
        e.target.value.length <= 1 ? e.target.value : newId[charNumber];
      setId(newId);
    }
  };
  useEffect(() => {
    if (touched) {
      // find empty item in id array
      const emptyItemIndex = id.findIndex((item) => !item);

      if (emptyItemIndex !== -1) {
        inputRefs[emptyItemIndex].current.focus();
      } else buttonRef.current.focus();
    }
  }, [id, touched, inputRefs]);

  const handleBackspace = (charNumber) => (e) => {
    if (e.keyCode === 8) {
      if (!id[charNumber] && id[charNumber - 1]) {
        // remove the value from the array of previous value
        const newId = [...id];
        newId[charNumber - 1] = e.target.value;
        setId(newId);
        return;
      }

      const newId = [...id];
      newId[charNumber] = '';
      setId(newId);
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const text = e.clipboardData.getData('Text');

    if (!text.match(/^[0-9a-zA-Z]*$/)) {
      setError('Invalid Id is pasted');
      return;
    }

    if (text.length !== idLength) {
      setError('Invalid Id is pasted');
      return;
    }

    setId(text.split(''));
  };

  return (
    <form
      className="flex flex-1 flex-col"
      onSubmit={(e) => {
        e.preventDefault();

        if (id.join('').length !== idLength) {
          setError('Invalid Id');
          return;
        }
        onSubmit(id.join(''));
      }}
    >
      <div className="my-4 flex justify-center gap-2 sm:gap-4 md:my-10 ">
        {new Array(idLength).fill(null).map((_, charNumber) => (
          <input
            key={charNumber}
            ref={inputRefs[charNumber]}
            className="focus:border-primary hover:border-textMuted/50 xs:h-12 xs:w-12 h-10 w-10 rounded border-2 border-[#F6F6F9] bg-white text-center text-lg transition focus:outline-none md:h-14 md:w-14"
            // autoFocus={charNumber === 0}
            value={id[charNumber] || ''}
            onFocus={handleFocus(charNumber)}
            onChange={handleChange(charNumber)}
            onKeyDown={handleBackspace(charNumber)}
            onPaste={handlePaste}
          />
        ))}
      </div>

      <button
        ref={buttonRef}
        className="text-lightGray ring-primary bg-primary mt-auto rounded p-6 text-center text-lg font-semibold focus:border-none focus:outline-none focus:ring-1 focus:ring-offset-1 disabled:opacity-50"
        disabled={loading || id.join('').length !== idLength}
        type="submit"
      >
        {loading ? (
          <div className="flex items-center justify-center gap-1">
            <LoaderIcon className="h-6 w-6" /> Loading...
          </div>
        ) : (
          'Prepare to send'
        )}
      </button>

      <ErrorPopup
        isOpen={Boolean(error)}
        onClose={() => setError('')}
        errorText={error}
        buttonText="Re-enter ID"
      />
    </form>
  );
};

export default IdForm;
