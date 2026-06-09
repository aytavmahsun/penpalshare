import { Fragment, useEffect } from 'react';
import Footer from '../components/Footer';
import Content from '../components/Complete/Content';
import { useLetterContext } from '../contexts/LetterContext';

const Complete = () => {
  const { resetAll } = useLetterContext();

  useEffect(() => {
    resetAll();
  }, [resetAll]);

  return (
    <Fragment>
      <main className="flex flex-1 items-center justify-center py-4">
        <Content />
      </main>
      <Footer className="hidden md:block" />
    </Fragment>
  );
};

export default Complete;
