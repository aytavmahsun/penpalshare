import { useState, useEffect } from "react";
import logoImage from "../../assets/images/logo-l.png";
import { useLetterContext } from "../../contexts/LetterContext";
import EnterId from "./EnterId";
import ConfirmUser from "./ConfirmUser";
import { useLazyQuery, useApolloClient } from "@apollo/client";
import { UserQueries } from "../../api/queries";
import { useNavigate, useParams } from "react-router-dom";
import ErrorPopup from "../ErrorPopup";
import LoaderIcon from "../../assets/icons/LoaderIcon";

const Content = () => {
  const { resetAll, setReceiver } = useLetterContext();
  // get id from params
  const { id } = useParams();

  // reset all on first render
  useEffect(() => {
    resetAll();
  }, [resetAll]);

  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [errorBtnText, setErrorBtnText] = useState("Re-enter ID");
  const client = useApolloClient();
  const [user, setUser] = useState(null);

  const [getUser, { loading }] = useLazyQuery(UserQueries.GET_ONE(), {
    onError: (e) => {
      if (id) {
        setErrorBtnText("Enter ID");
      } else {
        setErrorBtnText("Re-enter ID");
      }
      setError(
        e.message.split('"')[1] +
          " " +
          (e.message.split('"')[3] ? e.message.split('"')[3] : "")
      );

      if (id) {
        navigate("/");
      }
      client.resetStore();
    },
    onCompleted: (data) => {
      if (data.User) {
        if (id) {
          setUser(data.User);
        } else {
          setReceiver(data.User);
          navigate("/write");
        }
      }
    },
    fetchPolicy: "no-cache",
  });

  // check receiver anonymous receiving letter limit
  useEffect(() => {
    if (user) {
      if (user >= 10) {
        setError("User has reached the limit of anonymous receiving letters.");
      }
    }
  }, [user]);

  useEffect(() => {
    if (id) {
      if (id.length !== 6) {
        setErrorBtnText("Enter ID");
        setError("Invalid link.");
        navigate("/");
        return;
      }

      getUser({ variables: { id } });
    }
  }, [id, getUser, navigate]);

  return (
    <div className="md:shadow-card xs:px-8 mx-auto flex h-full max-w-2xl  flex-col rounded px-4 pt-3 sm:px-28 sm:pb-7 md:h-auto md:px-32 md:pb-12 md:pt-12 ">
      <div className="mx-auto mb-10 md:hidden">
        <img src={logoImage} alt="Penpal" />
      </div>

      <p className="text-text/[85] mb-3 text-justify text-sm sm:mb-6">
        Please enter the id of the member that you want to send letter. Please
        enter the id of the member that you want to send letter. Please enter
        the id of the member that you want to send letter.
      </p>

      {/* line */}
      <div className="bg-line/50 h-px w-full" />

      {id && loading ? (
        <div className="py-16 pt-20">
          <LoaderIcon className="text-primary mx-auto h-20 w-20" />
        </div>
      ) : user ? (
        <ConfirmUser user={user} />
      ) : (
        <EnterId getUser={getUser} loading={loading} error={error} />
      )}

      <ErrorPopup
        isOpen={Boolean(error)}
        onClose={() => {
          setError("");
        }}
        errorText={error}
        buttonText={errorBtnText}
      />
    </div>
  );
};

export default Content;
