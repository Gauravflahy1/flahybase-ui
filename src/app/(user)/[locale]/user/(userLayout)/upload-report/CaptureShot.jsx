"use client";
import { patientApiRoutes } from "@/api/apiRoutes";
import { useDeviceType } from "@/hooks/useDeviceType";
import CircularProgressLoader from "@/ui/loaders/CircularProgress";
import Modal from "@/ui/modals/Modal";
import { imageMaxSize, localstorageKeys } from "@/utils/constants";
import { getCookieInClient } from "@/utils/functions/getCookieInClient";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useRef, useState } from "react";
import { toast } from "react-toastify";
import Webcam from "react-webcam";

const CaptureShot = ({ setImage, image, onUploadComplete }) => {
  const t = useTranslations();
  const [isSmallDevice] = useDeviceType();
  const FACING_MODE_USER = "user";
  const videoConstraints = {
    facingMode: FACING_MODE_USER,
  };
  const [facingMode, setFacingMode] = useState(FACING_MODE_USER);
  const [openCamera, setOpenCamera] = useState(false);
  const [imageSizeInMB, setInSizeInMB] = useState(false);
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef(null);

  const handleUpload = async (e) => {
    try {
      setLoading(true);
      let formData = new FormData();
      if (imageSizeInMB > imageMaxSize) {
        toast.error(
          t("patientModule.fileSizeExceeds", {
            imageMaxSize: imageMaxSize,
          })
        );
        return;
      }
      formData.append("file", image);
      setLoading(true);
      await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}${patientApiRoutes.uploadReport}`,
        {
          method: "POST",
          body: formData,
          headers: {
            Authorization: `Bearer ${getCookieInClient(
              localstorageKeys.token
            )}`,
          },
        }
      )
        .then(async (res) => {
          const result = await res.json();
          if (result.errors) {
            toast.error(result.message);
            return
          }
          if (result) {
            onUploadComplete();
            setOpenCamera((prev) => !prev);
            setImage("");
            toast.success(result.message);
          }
        })
        .catch((err) => {
          console.log({ error: err });
        });
    } catch (e) {
      console.log("error Found : ", e);
    } finally {
      setLoading(false);
    }
  };

  const handleCapture = async (event) => {
    const file = event.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      const reader = new FileReader();
      reader.onload = async (e) => {
        const base64String = e.target.result; // This is the Base64 string
        setImage(base64String);
        try {
          setLoading(true);
          let formData = new FormData();
          const stringLength =
            base64String.length - "data:image/jpeg;base64,".length;
          const sizeInBytes =
            4 * Math.ceil(stringLength / 3) * 0.5624896334383812;
          const sizeInMb = sizeInBytes / 1000000;
          if (sizeInMb > imageMaxSize) {
            toast.error(
              t("patientModule.fileSizeExceeds", {
                imageMaxSize: imageMaxSize,
              })
            );
            return;
          }
          formData.append("file", file);
          setLoading(true);
          await fetch(
            `${process.env.NEXT_PUBLIC_API_URL}${patientApiRoutes.uploadReport}`,
            {
              method: "POST",
              body: formData,
              headers: {
                Authorization: `Bearer ${getCookieInClient(
                  localstorageKeys.token
                )}`,
              },
            }
          )
            .then(async (res) => {
              const result = await res.json();
              if (result.errors) {
                toast.error(result.errors[0].message);
                return;
              }
              if (result) {
                onUploadComplete()
                toast.success(result.message);
              }
            })
            .catch((err) => {
              console.log({ error: err });
            });
        } catch (e) {
          console.log("error Found : ", e);
        } finally {
          setLoading(false);
        }
      };

      reader.onerror = (error) => {
        console.error("Error reading file as Base64: ", error);
      };

      reader.readAsDataURL(file); // Converts the file to a Base64 string
    }
  };

  const handleDivClick = () => {
    // Programmatically click the hidden input
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  return (
    <div className="w-full">
      {/* code for open webcam in popup */}
      {!isSmallDevice && (
        <div
          className="w-full flex items-center gap-4 justify-center cursor-pointer px-6 py-7"
          onClick={() => setOpenCamera(true)}
        >
          <Image src="/images/captureCamera.svg" width={55} height={42} alt="Capture Report" />
          <p className="leading-[18px] md:text-lg text-base font-medium">
            <span
              dangerouslySetInnerHTML={{
                __html: t("patientModule.camera"),
              }}
            />
          </p>
        </div>
      )}

      {isSmallDevice && (
        <div style={{ textAlign: "center", padding: "9px" }}>
          <div
            className="flex items-center gap-5 justify-center p-4"
            onClick={handleDivClick} // Trigger input click on div click
            style={{ cursor: "pointer" }} // Add cursor pointer for better UX
          >
            <Image
              src="/images/captureCamera.svg"
              width={55}
              height={42}
              alt="Camera"
            />
            {loading ? (
              "Loading..."
            ) : (
              <p className="leading-[18px] md:text-lg text-base font-medium">
                <span
                  dangerouslySetInnerHTML={{
                    __html: t("patientModule.camera"),
                  }}
                />
              </p>
            )}
          </div>

          {/* Hidden file input */}
          <input
            type="file"
            accept="image/*"
            capture="environment"
            onChange={handleCapture}
            ref={fileInputRef} // Reference to trigger programmatically
            style={{ display: "none" }} // Completely hide the input
          />
        </div>
      )}
      <Modal
        show={openCamera}
        onClose={() => {
          setOpenCamera((prev) => !prev);
          setImage("");
        }}
      >
        <span
          className="flex justify-end mb-2 cursor-pointer"
          onClick={() => {
            setImage("")
            setOpenCamera((prev) => !prev)
          }}
        >
          <svg
            width="25"
            height="25"
            viewBox="0 0 25 25"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M12.5 22.9167C18.2292 22.9167 22.9167 18.2292 22.9167 12.5C22.9167 6.77083 18.2292 2.08333 12.5 2.08333C6.77084 2.08333 2.08334 6.77083 2.08334 12.5C2.08334 18.2292 6.77084 22.9167 12.5 22.9167Z"
              stroke="#E4373A"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M9.55206 15.4479L15.4479 9.55212"
              stroke="#E4373A"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M15.4479 15.4479L9.55206 9.55212"
              stroke="#E4373A"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </span>
        {image ? (
          <Image
            src={image}
            alt="Base64 encoded image"
            width={500} // Set appropriate width
            height={500} // Set appropriate height
          />
        ) : (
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
                          toast.error(t("patientModule.checkCameraPermission"));
                          return;
                        }
                        const stringLength =
                          imageSrc.length - "data:image/jpeg;base64,".length;
                        const sizeInBytes =
                          4 * Math.ceil(stringLength / 3) * 0.5624896334383812;
                        // const sizeInKb = sizeInBytes / 1000;
                        const sizeInMb = sizeInBytes / 1000000;
                        setInSizeInMB(sizeInMb);
                        setImage(imageSrc);
                      } catch (err) {
                        console.log(t("patientModule.somethingWentWrong"));
                      }
                    }}
                  >
                    <div className="flex gap-2 cursor-pointer align-middle justify-center mt-2 hover:bg-white border border-primary text-white bg-primary hover:text-primary rounded-md text-lg text-center font-semibold py-3">
                      {" "}
                      {t("patientModule.clickToCapture")}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </Webcam>
        )}
        {image && (
          <div
            onClick={handleUpload}
            className="flex gap-2 cursor-pointer align-middle justify-center mt-2 hover:bg-white border border-primary text-white bg-primary hover:text-primary rounded-md text-lg text-center font-semibold py-3"
          >
            {loading ? <CircularProgressLoader /> : t("patientModule.upload")}
          </div>
        )}
      </Modal>
    </div>
  );
};

export default CaptureShot;
