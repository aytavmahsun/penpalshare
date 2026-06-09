import logoImage from '../../assets/images/logo-l.png';
import playStoreImage from '../../assets/images/play-store-btn-l.png';
import appleStoreImage from '../../assets/images/apple-store-btn-l.png';

const Content = () => {
  return (
    <div className=" xs:px-8 mx-auto flex h-full max-w-xl flex-col rounded px-4 pt-3 sm:px-28 sm:pb-7 md:h-auto md:px-32 md:pb-12 md:pt-12 ">
      <div className="mx-auto mb-16 md:hidden">
        <img src={logoImage} alt="Penpal" />
      </div>

      <p className="text-text/[85] mb-3 text-justify text-sm sm:mb-6">
        Please enter the id of the member that you want to send letter. Please
        enter the id of the member that you want to send letter. Please enter
        the id of the member that you want to send letter.
      </p>

      <div className="grid items-center gap-8 px-8 py-8 md:grid-cols-2 md:gap-y-28 md:gap-x-4 md:px-0">
        <button className="order-2 w-full md:order-1">
          <img src={playStoreImage} alt="Google Play" className="w-full " />
        </button>
        <button className="order-3 w-full md:order-2">
          <img src={appleStoreImage} alt="App Store" className="w-full" />
        </button>

        <a
          className="text-text order-1 mb-8 w-full rounded border border-[#444562] bg-white py-3.5 px-6 text-center text-sm font-bold ring-[#444562] focus:outline-none focus:ring-1 focus:ring-offset-1 md:order-3 md:col-span-2"
          href="https://penpalapp.me"
          // target="_blank"
          // rel="noopener noreferrer"
        >
          PENPAL WEB PAGE
        </a>
      </div>
    </div>
  );
};

export default Content;
