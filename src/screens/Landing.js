import { Fragment } from 'react';
import Footer from '../components/Footer';
import Content from '../components/Landing/Content';

const Landing = () => {
  return (
    <Fragment>
      <main className="flex flex-1 items-center justify-center py-4">
        <Content />
      </main>
      <Footer />
    </Fragment>
  );
};

export default Landing;
