import playStoreImage from '../../assets/images/play-store-btn.png';
import appleStoreImage from '../../assets/images/apple-store-btn.png';
import shopImage from '../../assets/images/store.png';
import buyCofeeImage from '../../assets/images/buymeacoffee.png';
import {
  FacebookIcon,
  InstagramIcon,
  SpotifyIcon,
  TwitchIcon,
  TwitterIcon,
} from '../../assets/icons';

const Footer = ({ className }) => {
  return (
    <footer className={`border-line mx-2 py-2.5 sm:border-t-2 ${className}`}>
      <div className="flex justify-center sm:justify-between">
        <div className="flex gap-4">
          <a
            href="https://play.google.com/store/apps/details?id=universdynamics.penpal"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src={playStoreImage} alt="Google Play" />
          </a>
          <button>
            <img src={appleStoreImage} alt="App Store" />
          </button>
        </div>
        <div className="hidden gap-6 lg:flex ">
          <a
            className="border-textMuted flex items-center justify-center rounded border px-2 py-1"
            href="https://store.penpalapp.me"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src={shopImage} alt="store" />
            <span className="text-text font-roboto pr-2 text-sm font-bold uppercase">
              Visit Store
            </span>
          </a>
          <a
            className="border-textMuted flex items-center justify-center rounded border px-4 py-1"
            href="http://buymeacoffee.com/penpalapp"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src={buyCofeeImage} alt="Buy me a coffee" />
          </a>
        </div>
        <div className="text-primary hidden gap-4 sm:flex">
          <a
            className="flex items-center justify-center"
            href="https://twitter.com/penpalapp"
            target="_blank"
            rel="noopener noreferrer"
          >
            <TwitterIcon />
          </a>
          <a
            className="flex items-center justify-center"
            href="https://www.facebook.com/penpalapp"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FacebookIcon />
          </a>
          <a
            className="flex items-center justify-center"
            href="https://penpalapp.tumblr.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <TwitchIcon />
          </a>
          <a
            className="flex items-center justify-center"
            href="https://www.instagram.com/penpalapp/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <InstagramIcon />
          </a>
          <a
            className="flex items-center justify-center"
            href="https://open.spotify.com/user/ouwdrn83jvhilf1qu58qa2qw8?si=fyvSjoINQHmg3q51dCHnww"
            target="_blank"
            rel="noopener noreferrer"
          >
            <SpotifyIcon />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
