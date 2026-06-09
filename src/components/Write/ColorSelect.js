import { Fragment, useEffect } from 'react';
import { Listbox, Transition } from '@headlessui/react';
import { useQuery } from '@apollo/client';
import { ColorQueries } from '../../api/queries';
import { useLetterContext } from '../../contexts/LetterContext';
import PalletteIcon from '../../assets/icons/PalletteIcon';
import FontIcon from '../../assets/icons/FontIcon';
import ChevronIcon from '../../assets/icons/ChevronIcon';

const ColorSelect = () => {
  const { color, setColor } = useLetterContext();
  const { data, loading } = useQuery(ColorQueries.GET(), {
    variables: {
      filters: {
        is_premium: false,
      },
    },
  });
  useEffect(() => {
    if (!loading && data?.Colors) {
      setColor(
        data.Colors.find((color) => !color.is_premium && color.is_active)
      );
    }
  }, [loading, data, setColor]);

  return (
    <div className="sm:relative">
      <Listbox value={color} onChange={setColor}>
        <Listbox.Button
          className="bg-gray relative flex w-full items-center gap-1 rounded py-3 px-2"
          style={{
            color: color.web,
          }}
        >
          <PalletteIcon /> <FontIcon />
          <span className="text-text pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2">
            <ChevronIcon aria-hidden="true" />
          </span>
        </Listbox.Button>

        <Transition.Root>
          <Transition.Child
            as={Fragment}
            enter="transition duration-150 ease-out"
            enterFrom="transform opacity-0"
            enterTo="transform opacity-100"
            leave="transition duration-100 ease-out"
            leaveFrom="transform opacity-100"
            leaveTo="transform opacity-0"
          >
            <div className="absolute inset-0 z-30 bg-black/70 sm:hidden" />
          </Transition.Child>
          <Transition.Child
            as={Fragment}
            enter="transition duration-150 origin-bottom sm:origin-top ease-out"
            enterFrom="transform scale-95 opacity-0"
            enterTo="transform scale-100 opacity-100"
            leave="transition duration-100 origin-bottom sm:origin-top ease-out"
            leaveFrom="transform scale-100 opacity-100"
            leaveTo="transform scale-95 opacity-0"
          >
            <Listbox.Options
              static
              className="absolute bottom-0 left-0 z-40 mt-1.5 w-full rounded bg-white px-4 py-2 shadow-md sm:bottom-auto sm:px-2"
            >
              <h4 className="text-text my-14 text-center text-lg font-bold sm:hidden">
                Color change
              </h4>

              <div className="thin-scrollbar red-scrollbar max-h-60 overflow-auto px-4 sm:px-2">
                {data?.Colors.map((color, index) => (
                  <Listbox.Option
                    key={color._id}
                    value={color}
                    disabled={color.is_premium}
                    className={`text-text/[85] cursor-pointer bg-white px-2 ${
                      color.is_premium ? 'cursor-not-allowed opacity-70' : ''
                    }`}
                    style={{
                      color: color.web,
                    }}
                  >
                    {({ selected }) => (
                      <div className="xs:px-8 flex items-center gap-2 px-4 sm:px-0">
                        <span
                          className={`mb-1.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                            selected ? 'border-[#FA4A0C]' : 'border-[#9F9F9F]'
                          }`}
                        >
                          <span
                            className={`h-2 w-2 rounded-full ${
                              selected ? 'bg-[#FA4A0C]' : ''
                            } `}
                          />
                        </span>
                        <span
                          className={`flex-1 border-b py-3.5 text-lg sm:py-3 ${
                            index === data.Colors.length - 1
                              ? 'border-transparent'
                              : 'border-black/25'
                          }`}
                        >
                          {color.name}
                        </span>
                      </div>
                    )}
                  </Listbox.Option>
                ))}
              </div>
              <Listbox.Option
                key={color._id}
                value={color}
                disabled={color.is_premium}
                className={`text-text/[85] cursor-pointer bg-white px-2 sm:hidden ${
                  color.is_premium ? 'cursor-not-allowed' : ''
                }`}
                style={{
                  color: color.web,
                }}
              >
                <button className="text-lightGray ring-primary bg-primary mb-6 mt-14 w-full  rounded py-6 px-6 text-center text-lg font-semibold focus:border-none focus:outline-none focus:ring-1 focus:ring-offset-1 disabled:opacity-50 md:mb-0 md:w-auto md:px-24">
                  Done
                </button>
              </Listbox.Option>
            </Listbox.Options>
          </Transition.Child>
        </Transition.Root>
      </Listbox>
    </div>
  );
};

export default ColorSelect;
