"use client";
import React, { useState } from "react";
import { CompanyLogo } from "@/components/companyLogo";
import HomeEffect from "@/components/HomeEffect";
import NavigationBar from "@/components/mainNavigationBar";
import { useRouter } from "next/navigation";
import { TextMarquee } from "@/components/TextMarquee";
import { Layout } from "antd";
import AppFooter from "@/components/Footer";

const { Header, Content, Footer } = Layout;

export default function Home() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const handleNavigate = (path) => {
    setLoading(true);
    router.push(path);
  };

  return (
    <>
      {/* background effect */}
      <HomeEffect />
      <Layout className="flex flex-col font-futura min-h-screen bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-[#05081c] via-[#05081c] to-[#090E32]">
        <Header className="flex w-full p-0">
          <NavigationBar />
        </Header>

        <Content className="z-20 flex flex-col mt-[-60px] h-screen justify-between">
          <div></div>

          {/* main box */}
          <div className="flex flex-col gap-5 justify-center items-center lg:w-[700px] w-full mx-auto h-[320px] homepage-box1 rounded-[10px]">
            <div className="flex flex-row justify-center items-center">
              <CompanyLogo width="166" />
            </div>
            <div className="flex flex-row justify-center items-center">
              <p className="capitalize font-proxima font-light text-black text-4xl text-center">
                Care as Unique as You™
              </p>
            </div>
          </div>

          {/* ✅ three options (mobile only, centered & underlined) */}
          <div className="flex flex-col items-center p-4 gap-3 mx-auto h-auto w-full homepage-box1 rounded-[10px] md:hidden">
            <p className="text-2xl text-black">Personalize Your Care For</p>

            {/* If loading → show spinner */}
            {loading ? (
              <div className="flex items-center justify-center mt-4">
                <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-black"></div>
              </div>
            ) : (
              <>
                <p
                  onClick={() => handleNavigate("/flahylife")}
                  className="text-2xl text-black underline cursor-pointer hover:text-gray-700 transition"
                >
                  Wellness
                </p>

                <p
                  onClick={() => handleNavigate("/flahyclarity")}
                  className="text-2xl text-black underline cursor-pointer hover:text-gray-700 transition"
                >
                  Mental Health
                </p>

                <p
                  onClick={() => handleNavigate("/flahyneuro")}
                  className="text-2xl text-black underline cursor-pointer hover:text-gray-700 transition"
                >
                  Neurology
                </p>
              </>
            )}
          </div>



          {/* moving text */}
          <div className="flex flex-col w-full text-black mt-4">
            <TextMarquee
              velocity="15"
              direction="ltr"
              color="#000"
              text="CCATTTCTTCCTATTACAATGCCAACAGCAAATCTTGGAATTGGGACATCTCGCGCCAAATGAGACCGTAGAATCGATGGGAATCTGTTGAGGCTTGTGAGG"
            />
            <TextMarquee
              velocity="15"
              direction="rtl"
              color="#000"
              text="CTGAAACTTCATCTCACCATGAGGCTCCACAGGATCCACAATCATTGTGAGCGGGTCTCGGCAGGCCTCCTCCGAAGGCTGGGCGGGGCACACTCCTGCCGG"
            />
          </div>
        </Content>

        <Footer className="p-0 z-10">
          <AppFooter />
        </Footer>
      </Layout>
    </>
  );
}
