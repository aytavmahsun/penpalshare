import { useState } from "react";
import { useLetterContext } from "../../contexts/LetterContext";
import { useNavigate } from "react-router-dom";
import ProfileModal from "../ProfileModal";

const ConfirmUser = ({ user }) => {
  const [openProfileModal, setOpenProfileModal] = useState(false);
  const navigate = useNavigate();

  const { setReceiver } = useLetterContext();

  return (
    <div className="flex flex-col items-center py-8">
      <img
        src={user.avatar.avatar}
        alt="avatar"
        className="h-32 w-32 cursor-pointer rounded-lg"
        onClick={() => setOpenProfileModal(true)}
      />
      <h2 className="text-dark mt-2 text-center text-xl font-bold">
        Id: {user.user_pin}
      </h2>

      <button
        className="text-lightGray ring-primary bg-primary mt-14 w-full rounded p-6 text-center text-lg font-semibold focus:border-none focus:outline-none focus:ring-1 focus:ring-offset-1"
        onClick={() => {
          setReceiver(user);
          console.log("user-receiver", user);

          navigate("/write");
        }}
      >
        Send letter to {user.user_pin}
      </button>
      <ProfileModal
        isOpen={openProfileModal}
        onClose={() => {
          setOpenProfileModal(false);
        }}
        user={user}
      />
    </div>
  );
};

export default ConfirmUser;
