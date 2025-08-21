import { useContext } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { userDataContext } from "./context/UserContext";
import Customize from "./Pages/Customize";
import SignIn from "./Pages/SignIn.jsx";
import SignUp from "./Pages/SignUp.jsx";
import Home from "./Pages/Home.jsx";
import Customize2 from "./Pages/Customize2.jsx";
const App = () => {
  // eslint-disable-next-line no-unused-vars
  const { userData, setUserData } = useContext(userDataContext);
  return (
    <Routes>
      <Route
        path="/"
        element={
          (userData?.assistantImage && userData?.assistantName) ? (
            <Home />
          ) : (
            <Navigate to={"/customize"} />
          )
        }
      />
      <Route
        path="/signup"
        element={!userData ? <SignUp /> : <Navigate to={"/"} />}
      />
      <Route
        path="/signin"
        element={!userData ? <SignIn /> : <Navigate to={"/"} />}
      />
      <Route
        path="/customize"
        element={userData ? <Customize /> : <Navigate to={"/signin"} />}
      />
      <Route
        path="/customize2"
        element={userData ? <Customize2 /> : <Navigate to={"/signin"} />}
      />
    </Routes>
  );
};

export default App;
