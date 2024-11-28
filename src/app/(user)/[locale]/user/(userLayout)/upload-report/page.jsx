"use client";
import { patientApiRoutes } from "@/api/apiRoutes";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useState } from "react";
import CaptureShot from "./CaptureShot";
import { getCookieInClient } from "@/utils/functions/getCookieInClient";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import HeaderWithBackButton from "@/components/HeaderWithBackButton";
import { useTranslations } from "next-intl";

// Dynamically import react-webcam, disable SSR
const Webcam = dynamic(() => import("react-webcam"), { ssr: false });

export default function UploadReport() {
  //hooks
  const router = useRouter();
  const t = useTranslations();
  const [image, setImage] = useState();
  const [imageCapture, setImageCapture] = useState("");
  const [uploadFile, setUploadFile] = useState({});

  const onSelectFile = async (e) => {
    e.preventDefault();
    let files;
    if (e.dataTransfer) {
      files = e.dataTransfer.files;
    } else if (e.target) {
      files = e.target.files;
    }
    try {
      if (files && files[0]) {
        let formData = new FormData();
        const file = files[0];
        setUploadFile(file);
        formData.append("file", file);

        await fetch(
          `https://hot-informed-hen.ngrok-free.app${patientApiRoutes.uploadReport}`,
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
              toast.success(result.message);
            }
          })
          .catch((err) => {
            console.log({ error: err });
          });
      }
    } catch (e) {
      console.log({ fetch_error: e });
    }
  };

  return (
    <div className="p-6">
      <HeaderWithBackButton heading={t("patientModule.uploadReport")} />

      <div className=" bg-white p-4 rounded min-h-[calc(100vh-214px)]">
        <h2 className="text-lg font-semibold pb-4 text-lightBlack ">
          {t("patientModule.noDataYet")}
        </h2>
        <form className="align-middle flex gap-6 items-center flex-wrap sm:flex-nowrap">
          {/* ==== code for upload report ==== */}

          <div className="flex items-center justify-center w-full">
            <label
              htmlFor="dropzone-file"
              className="flex items-center justify-center w-full h-28 sm:h-36 border-2 border-dashed border-primary rounded-xl bg-[#D8E8D4] hover:bg-[#d0fcc4] cursor-pointer"
            >
              <div className="flex items-center gap-4 justify-center">
                <svg
                  width="55"
                  height="42"
                  viewBox="0 0 55 42"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M55 26.4808C55 27.4993 55 28.5179 55 29.5474C54.9354 29.8759 54.8493 30.2045 54.7955 30.544C53.7947 36.9072 47.9296 42 41.5694 42C31.6687 42 21.768 42 11.878 42C11.4368 42 10.9848 41.9671 10.5436 41.9124C5.58243 41.2991 1.493 37.5863 0.341503 32.6687C-0.84228 27.6307 1.10558 22.4832 5.34568 19.6466C6.34651 18.9785 7.47649 18.4966 8.62799 17.8943C8.62799 17.5 8.5957 16.9852 8.63875 16.4814C9.23064 9.23108 15.806 4.12737 22.8119 5.49639C23.2961 5.59496 23.5329 5.46353 23.8342 5.11306C27.5685 0.754096 32.2391 -0.888731 37.7706 0.458387C44.658 2.12312 48.8551 8.97918 48.0264 15.3533C47.9726 15.7476 48.1125 15.9229 48.4246 16.12C51.7285 18.2338 53.87 21.2128 54.7202 25.1117C54.8171 25.5717 54.9139 26.0208 55 26.4808ZM30.9584 34.9797C30.9584 31.475 30.9584 28.0031 30.9584 24.4765C33.2291 24.4765 35.4568 24.4765 37.5984 24.4765C34.2192 21.0375 30.8401 17.5985 27.5578 14.2581C24.2109 17.6643 20.8317 21.1032 17.4633 24.5422C19.6049 24.5422 21.8218 24.5422 24.0925 24.5422C24.0925 28.0469 24.0925 31.5078 24.0925 34.9797C26.374 34.9797 28.6124 34.9797 30.9584 34.9797Z"
                    fill="#3B8C27"
                  />
                </svg>

                {uploadFile?.name ? (
                  <p className="leading-[18px] text-sm text-primary font-normal">
                    {uploadFile.name}
                  </p>
                ) : (
                  <p className="leading-[18px] text-sm text-primary font-normal">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: t("patientModule.dropFilesHere"),
                      }}
                    />
                  </p>
                )}
              </div>

              <input
                id="dropzone-file"
                type="file"
                className="hidden"
                accept="application/pdf"
                onChange={(e) => onSelectFile(e)}
              />
            </label>
          </div>
          {/* ===== upload report by camera */}
          <div className="flex items-center justify-center w-full">
            <label
              htmlFor="camera-file"
              className="flex flex-col items-center justify-center w-full h-28 sm:h-36 border-2 border-dashed border-primary rounded-xl bg-[#D8E8D4] hover:bg-[#d0fcc4] cursor-pointer"
            >
              <div className="text-gray-500">
                <CaptureShot setImage={setImage} image={image} />
              </div>
            </label>
          </div>
        </form>
      </div>

      {/* <Image
        src={image}
        alt="Base64 encoded image"
        width={500} // Set appropriate width
        height={500} // Set appropriate height
      /> */}
    </div>
  );
}
