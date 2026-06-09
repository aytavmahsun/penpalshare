import { Dialog, Transition } from '@headlessui/react';
import { Fragment } from 'react';
import InterestsSlider from './InterestSlider';
import ChevronLightLeft from '../../assets/icons/ChevronLightLeft';

const ProfileModal = ({ isOpen, onClose, user }) => {
  return (
    <Transition.Root appear show={isOpen} as={Fragment}>
      <Dialog
        as="div"
        className="font-kufam fixed inset-0 z-10 overflow-y-auto"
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
            <div className="text-text absolute inset-0 flex w-full transform flex-col items-center rounded bg-white px-8 pt-10 pb-10 text-left align-middle text-sm shadow-xl transition-all sm:relative sm:max-w-md sm:px-16 sm:pt-24">
              <div className="relative mb-8 w-full text-center sm:hidden">
                <button className="absolute top-0 left-0" onClick={onClose}>
                  <ChevronLightLeft className="h-5 w-5" />
                </button>
                <h1 className="text-lg font-bold">Profile</h1>
              </div>

              {/* avatar */}
              <div className="sm:absolute sm:top-0 sm:-translate-y-16">
                <img
                  src={user.avatar.avatar}
                  alt="avatar"
                  className="h-32 w-32 rounded-lg"
                />
                <h2 className="text-dark mt-2 text-center text-xl font-bold">
                  Id: {user.user_pin}
                </h2>
              </div>

              {/* info */}
              <div className="border-gray mt-8 grid w-full grid-cols-2 gap-8 border-t border-b py-2">
                <div className="">
                  Country : {user.biography.country.country}
                </div>
                <div>Gender : {user.biography.gender.name}</div>
              </div>

              {/* languages */}
              <div className="mt-2 mb-6 grid w-full grid-cols-2 gap-8">
                <div>
                  {user.native_language.language.name} :{' '}
                  <span className="text-primary mx-2">Native</span>
                </div>
                {user.speaking_languages.map(({ language, stars }) => (
                  <div key={language._id}>
                    {language.name} :
                    <div className="ml-3 inline-flex flex-row-reverse items-center justify-end gap-1">
                      {[...new Array(5)].map((_, index) => (
                        <span
                          key={index}
                          className={`inline-block h-2 w-2 rounded-full ${
                            index < stars ? 'bg-secondary' : 'bg-line'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* about */}
              {user.biography.about && (
                <div className="w-full">
                  <h3 className="text-text text-lg font-bold">About user</h3>
                  <p className="font-roboto mt-2 text-justify">
                    {user.biography.about}
                  </p>
                </div>
              )}

              {/* interests */}
              {user.interests.length > 0 && (
                <div className="mt-2 w-full">
                  <h3 className="text-text text-lg font-bold">Interests</h3>

                  <InterestsSlider interests={user.interests} />
                </div>
              )}
            </div>
          </Transition.Child>
        </div>
      </Dialog>
    </Transition.Root>
  );
};

export default ProfileModal;
