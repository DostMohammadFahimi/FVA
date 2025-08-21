import { useContext, useRef } from "react";
import { LuImageUp } from "react-icons/lu";
import image1 from "../assets/image1.jpeg";
import image2 from "../assets/image2.jpeg";
import image4 from "../assets/image4.jpeg";
import image5 from "../assets/image5.jpeg";
import image6 from "../assets/image6.png";
import image7 from "../assets/image7.jpg";
import login from "../assets/login.png";
import Crad from "../components/Crad";
import { userDataContext } from "../context/UserContext";
import { useNavigate } from "react-router-dom";

const Customize = () => {
  const {
    serverUrl,
    userData,
    setUserData,
    frontendImage,
    setFrontendImage,
    backendImage,
    setBackendImage,
    selectedImage,
    setSelectedImage,
  } = useContext(userDataContext);
  const inputImage = useRef();
  const navigate = useNavigate();
  
  const handleImage = (e) => {
    const file = e.target.files[0];
    setBackendImage(file);
    setFrontendImage(URL.createObjectURL(file));
  };
  return (
    <div className="w-full h-[100vh] bg-gradient-to-t from-[#000000] to-[#0000ff] flex justify-center items-center flex-col p-[20px] ">
      <h1 className="text-white text-[30px] mb-[30px] text-center">
        Select your <span className="text-blue-200">Assistant Image</span>
      </h1>
      <div className="w-full , max-w-[900px]  flex justify-center items-center flex-wrap gap-[20px]  ">
        <Crad image={image1} />
        <Crad image={image2} />
        <Crad image={image4} />
        <Crad image={image5} />
        <Crad image={image6} />
        <Crad image={image7} />
        <Crad image={login} />
        <div
          className={`w-[70px] h-[140px] lg:w-[150px] lg:h-[250px] bg-[#020220] border-2 border-[#0000ff66] rounded-2xl overflow-hidden hover:shadow-2xl hover:shadow-blue-950 cursor-pointer hover:border-4 hover:border-white flex items-center justify-center ${
            selectedImage == "input"
              ? "border-4 border-white shadow-2xl shadow-blue-950"
              : null
          }`}
          onClick={() => {
            inputImage.current.click();
            setSelectedImage("input");
          }}
        >
          {!frontendImage && (
            <LuImageUp className=" text-white w-[30px] h-[30px] " />
          )}
          {frontendImage && (
            <img src={frontendImage} className="h-full object-cover" />
          )}
        </div>
        <input
          type="file"
          accept="image/*"
          ref={inputImage}
          hidden
          onChange={handleImage}
        />
      </div>
      {selectedImage && (
        <button
          className="w-[150px] h-[55px] bg-gradient-to-r mt-[15px] from-blue-500 to-cyan-400 text-white text-lg font-semibold rounded-2xl shadow-lg hover:shadow-cyan-500/50 hover:scale-[1.02] transition-all duration-300"
          onClick={() => navigate("/customize2")}
        >
          Next
        </button>
      )}
    </div>
  );
};

export default Customize;
