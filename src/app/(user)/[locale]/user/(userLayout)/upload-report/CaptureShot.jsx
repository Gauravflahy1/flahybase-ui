"use client";
import { patientApiRoutes } from "@/api/apiRoutes";
import { useDeviceType } from "@/hooks/useDeviceType";
import CircularProgressLoader from "@/ui/loaders/CircularProgress";
import Modal from "@/ui/modals/Modal";
import { imageMaxSize } from "@/utils/constants";
import { getCookieInClient } from "@/utils/functions/getCookieInClient";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useCallback, useState } from "react";
import { toast } from "react-toastify";
import Webcam from "react-webcam";

const CaptureShot = ({ setImage, image }) => {
  const t = useTranslations();
  const [isSmallDevice] = useDeviceType();
  const FACING_MODE_USER = "user";
  const FACING_MODE_ENVIRONMENT = "environment";
  const videoConstraints = {
    facingMode: FACING_MODE_USER,
  };
  const [facingMode, setFacingMode] = useState(FACING_MODE_USER);
  const [openCamera, setOpenCamera] = useState(false);
  const [imageSizeInMB, setInSizeInMB] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleClick = useCallback(() => {
    setFacingMode((prevState) =>
      prevState === FACING_MODE_USER
        ? FACING_MODE_ENVIRONMENT
        : FACING_MODE_USER
    );
  }, []);

  const handleUpload = async (e) => {
    try {
      setLoading(true);
      let formData = new FormData();
      if (imageSizeInMB > imageMaxSize) {
        toast.error(`Please select an image of less than ${imageMaxSize}mb`);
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
            Authorization: `Bearer ${getCookieInClient("auth_token")}`,
          },
        }
      )
        .then(async (res) => {
          const result = await res.json();
          if (result) {
            setOpenCamera((prev) => !prev);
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

  return (
    <div className="webcam-border-wrapper">
      {/* code for open webcam in popup */}
      {!isSmallDevice && (
        <div
          className="flex items-center gap-4 justify-center"
          onClick={() => setOpenCamera(true)}
        >
          <svg
            width="52"
            height="41"
            viewBox="0 0 52 41"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <g clip-path="url(#clip0_666_1875)">
              <path
                d="M52 12.0995C52 20.2394 52 28.3692 52 36.509C51.9695 36.5892 51.9288 36.6594 51.9186 36.7396C51.3182 39.3861 49.3033 41 46.5558 41C32.8485 41 19.1413 41 5.43405 41C2.26928 40.99 0 38.7545 0 35.6369C0 28.0985 0 20.5702 0 13.0318C0 9.94425 2.26928 7.69878 5.40352 7.69878C7.31663 7.69878 9.22975 7.69878 11.1429 7.69878C12.3843 7.69878 13.2086 7.11736 13.6055 5.9445C14.0838 4.54108 14.5519 3.13765 15.0301 1.73423C15.4067 0.601467 16.2411 0 17.4114 0C23.1303 0 28.8493 0 34.5683 0C35.7487 0 36.5933 0.601467 36.9699 1.70416C37.4481 3.12763 37.9264 4.54108 38.4149 5.96455C38.8016 7.10734 39.636 7.68875 40.847 7.68875C42.8618 7.68875 44.8767 7.6687 46.8916 7.69878C48.4485 7.71883 49.7206 8.37042 50.7483 9.5132C51.42 10.265 51.7354 11.1672 52 12.0995ZM26 35.8675C33.1742 35.8575 39.0254 30.0733 38.9949 23.0362C38.9644 15.979 33.1436 10.265 25.9898 10.265C18.8055 10.2751 12.9644 16.0391 12.9949 23.0863C13.0356 30.1435 18.8665 35.8775 26 35.8675ZM44.9887 16.39C45.9757 16.39 46.8 15.578 46.8102 14.6056C46.8204 13.6433 45.9859 12.8213 45.009 12.8012C44.0117 12.7912 43.1671 13.6232 43.1773 14.6156C43.1773 15.598 44.0016 16.4 44.9887 16.39Z"
                fill="#3B8C27"
              />
              <path
                d="M26.0107 30.7358C21.7062 30.7459 18.175 27.2674 18.1954 23.0471C18.2158 18.8168 21.7062 15.3984 26.0005 15.3984C30.305 15.3984 33.8361 18.8669 33.8158 23.0872C33.7852 27.3075 30.305 30.7258 26.0107 30.7358Z"
                fill="#3B8C27"
              />
            </g>
            <defs>
              <clipPath id="clip0_666_1875">
                <rect width="52" height="41" fill="white" />
              </clipPath>
            </defs>
          </svg>

          <p className="leading-[18px] text-sm text-primary font-medium">
            <span
              dangerouslySetInnerHTML={{
                __html: t("patientModule.openCameraToClick"),
              }}
            />
          </p>
        </div>
      )}

      {isSmallDevice &&
        (navigator.platform == "iPhone" ||
          navigator.userAgent.includes("Android")) && (
          <span
            className="switch-camera flex items-center gap-4 justify-center"
            onTouchStartCapture={handleClick}
          >
            <svg
              width="52"
              height="41"
              viewBox="0 0 52 41"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <g clip-path="url(#clip0_666_1875)">
                <path
                  d="M52 12.0995C52 20.2394 52 28.3692 52 36.509C51.9695 36.5892 51.9288 36.6594 51.9186 36.7396C51.3182 39.3861 49.3033 41 46.5558 41C32.8485 41 19.1413 41 5.43405 41C2.26928 40.99 0 38.7545 0 35.6369C0 28.0985 0 20.5702 0 13.0318C0 9.94425 2.26928 7.69878 5.40352 7.69878C7.31663 7.69878 9.22975 7.69878 11.1429 7.69878C12.3843 7.69878 13.2086 7.11736 13.6055 5.9445C14.0838 4.54108 14.5519 3.13765 15.0301 1.73423C15.4067 0.601467 16.2411 0 17.4114 0C23.1303 0 28.8493 0 34.5683 0C35.7487 0 36.5933 0.601467 36.9699 1.70416C37.4481 3.12763 37.9264 4.54108 38.4149 5.96455C38.8016 7.10734 39.636 7.68875 40.847 7.68875C42.8618 7.68875 44.8767 7.6687 46.8916 7.69878C48.4485 7.71883 49.7206 8.37042 50.7483 9.5132C51.42 10.265 51.7354 11.1672 52 12.0995ZM26 35.8675C33.1742 35.8575 39.0254 30.0733 38.9949 23.0362C38.9644 15.979 33.1436 10.265 25.9898 10.265C18.8055 10.2751 12.9644 16.0391 12.9949 23.0863C13.0356 30.1435 18.8665 35.8775 26 35.8675ZM44.9887 16.39C45.9757 16.39 46.8 15.578 46.8102 14.6056C46.8204 13.6433 45.9859 12.8213 45.009 12.8012C44.0117 12.7912 43.1671 13.6232 43.1773 14.6156C43.1773 15.598 44.0016 16.4 44.9887 16.39Z"
                  fill="#3B8C27"
                />
                <path
                  d="M26.0107 30.7358C21.7062 30.7459 18.175 27.2674 18.1954 23.0471C18.2158 18.8168 21.7062 15.3984 26.0005 15.3984C30.305 15.3984 33.8361 18.8669 33.8158 23.0872C33.7852 27.3075 30.305 30.7258 26.0107 30.7358Z"
                  fill="#3B8C27"
                />
              </g>
              <defs>
                <clipPath id="clip0_666_1875">
                  <rect width="52" height="41" fill="white" />
                </clipPath>
              </defs>
            </svg>

            <p className="leading-[18px] text-sm text-primary font-medium">
              <span
                dangerouslySetInnerHTML={{
                  __html: t("patientModule.openCameraToClick"),
                }}
              />
            </p>
          </span>
        )}
      <Modal
        show={openCamera}
        onClose={() => {
          setOpenCamera((prev) => !prev);
          setImage("");
        }}
      >
        <span
          className="flex justify-end mb-2"
          onClick={() => setOpenCamera((prev) => !prev)}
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
                    <div className="flex gap-2 align-middle justify-center mt-2 hover:bg-white border border-primary text-white bg-primary hover:text-primary rounded-md text-lg text-center font-semibold py-3">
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
            className="flex gap-2 align-middle justify-center mt-2 hover:bg-white border border-primary text-white bg-primary hover:text-primary rounded-md text-lg text-center font-semibold py-3"
          >
            {loading ? <CircularProgressLoader /> : t("patientModule.upload")}
          </div>
        )}
      </Modal>
    </div>
  );
};

export default CaptureShot;
