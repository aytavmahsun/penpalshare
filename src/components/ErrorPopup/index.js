import { Dialog, Transition } from '@headlessui/react';
import { Fragment } from 'react';
import ErrorIcon from '../../assets/icons/ErrorIcon';

const ErrorPopup = ({ isOpen, onClose, errorText, buttonText }) => {
  return (
    <Transition.Root appear show={isOpen} as={Fragment}>
      <Dialog
        as="div"
        className="fixed inset-0 z-10 overflow-y-auto"
        onClose={onClose}
      >
        <div className="flex min-h-screen items-end justify-center text-center sm:items-center">
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <Dialog.Overlay className="fixed inset-0 bg-black/70" />
          </Transition.Child>

          <Transition.Child
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0 scale-95"
            enterTo="opacity-100 scale-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100 scale-100"
            leaveTo="opacity-0 scale-95"
          >
            <div className="flex w-full transform flex-col items-center overflow-hidden rounded bg-white px-12 py-10 text-left align-middle shadow-xl transition-all sm:max-w-md">
              <span className="text-secondary my-11">
                <ErrorIcon />
              </span>

              <p className="text-text px-6 text-justify text-sm">{errorText}</p>

              <button
                type="button"
                className="focus-visible:ring-secondary font-roboto bg-secondary mt-12 w-full justify-center rounded px-8 py-6 text-lg font-bold text-[#F6F6F9] focus:outline-none focus-visible:ring-1 focus-visible:ring-offset-1"
                onClick={onClose}
              >
                {buttonText}
              </button>
            </div>
          </Transition.Child>
        </div>
      </Dialog>
    </Transition.Root>
  );
};

export default ErrorPopup;
