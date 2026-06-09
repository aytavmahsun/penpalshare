import EditIcon from '../../assets/icons/EditIcon';
import IdForm from './IdForm';

const EnterId = ({ getUser, loading, error }) => {
  return (
    <>
      <div className="text-text my-6 flex items-center justify-center sm:my-10">
        <EditIcon />
      </div>

      <p className="text-text/[85] text-justify text-sm">
        Please enter the id of the member that you want to send letter.
      </p>

      <IdForm
        onSubmit={(id) => {
          getUser({ variables: { id } });
        }}
        loading={loading}
        haveError={error}
      />
    </>
  );
};

export default EnterId;
