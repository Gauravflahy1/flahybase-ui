import { useDeviceType } from "@/hooks/useDeviceType";
import Modal from "@/ui/modals/Modal";
import { useCallback, useState } from "react";
import { toast } from "react-toastify";
import Webcam from "react-webcam";

const CaptureShot = ({ setImage, setImgSize }) => {
  const [isSmallDevice] = useDeviceType();
  const FACING_MODE_USER = "user";
  const FACING_MODE_ENVIRONMENT = "environment";
  const videoConstraints = {
    facingMode: FACING_MODE_USER,
  };
  const [facingMode, setFacingMode] = useState(FACING_MODE_USER);
  const [openCamera, setOpenCamera] = useState(false);

  const handleClick = useCallback(() => {
    setFacingMode((prevState) =>
      prevState === FACING_MODE_USER
        ? FACING_MODE_ENVIRONMENT
        : FACING_MODE_USER
    );
  }, []);

  return (
    <div>
      {
        <div>
          {/* code for cross button to close camera popup */}
          <div>
            {/* code for open webcam in popup */}
            <div className="webcam-border-wrapper">
              {!isSmallDevice && (
                <span
                  className="border-after"
                  onClick={() => setOpenCamera(true)}
                >
                  {" "}
                  camera
                </span>
              )}

              {isSmallDevice &&
                (navigator.platform == "iPhone" ||
                  navigator.userAgent.includes("Android")) && (
                  <span
                    className="switch-camera"
                    onTouchStartCapture={handleClick}
                  >
                    camera
                  </span>
                )}
              <Modal
                show={openCamera}
                onClose={() => setOpenCamera((prev) => !prev)}
              >
                <span onClick={() => setOpenCamera((prev) => !prev)}>
                  cross
                </span>
                <Webcam
                  className="camContainer"
                  audio={false}
                  screenshotFormat="image/jpeg"
                  videoConstraints={{
                    ...videoConstraints,
                    facingMode,
                  }}
                >
                  {({ getScreenshot }) => (
                    <div
                      sx={{
                        position: "absolute",
                        top: isSmallDevice ? "100%" : "120%",
                      }}
                    >
                      <div>
                        <div
                          className="camera-Icon"
                          onClick={() => {
                            try {
                              const imageSrc = getScreenshot();
                              if (!imageSrc) {
                                toast.error("check camera permission");
                                return;
                              }
                              const stringLength =
                                imageSrc.length -
                                "data:image/jpeg;base64,".length;
                              const sizeInBytes =
                                4 *
                                Math.ceil(stringLength / 3) *
                                0.5624896334383812;
                              const sizeInKb = sizeInBytes / 1000;
                              setImage(imageSrc);
                              setOpenCamera(false);
                            } catch (err) {
                              console.log("something went wrong");
                            }
                          }}
                        >
                          camera icon
                        </div>
                      </div>
                    </div>
                  )}
                </Webcam>
              </Modal>
            </div>
          </div>
        </div>
      }
    </div>
  );
};

export default CaptureShot;
