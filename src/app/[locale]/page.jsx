'use client';
import React from "react";
import { CompanyLogo } from "@/components/companyLogo";
import HomeEffect from "@/components/HomeEffect";
import NavigationBar from "@/components/mainNavigationBar";
import { TextMarquee } from "@/components/TextMarquee";

import { Layout } from "antd";
import AppFooter from "@/components/Footer";
const { Header, Content, Footer } = Layout;

export default function Home() {
  return (
    <>
    {/* background effect */}
    <HomeEffect />
      <Layout className="flex flex-col font-futura min-h-screen bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-[#05081c] via-[#05081c] to-[#090E32]">
        <Header className="flex w-full p-0 ">
          <NavigationBar />
        </Header>
        <Content className="z-20 flex flex-col mt-[-60px] h-screen justify-between">
          <div className=""></div>
          {/* added stylized box */}
          <div className="flex flex-col  border-2 border-[#ffffff05] self-center bg-gray-300/5 w-fit rounded-3xl backdrop-blur-sm p-5 px-7 shadow-3xl ">
          <div className="flex flex-row justify-center items-center ">
            <div>
              <CompanyLogo width="250" />
            </div>
          </div>
          <div className="flex flex-row justify-center items-center mt-10">
            <p className=" capitalize font-proxima-nova font-semibold text-black text-4xl text-center">
              Care as Unique as You™  
            </p>
          </div>
          </div>
          <div className="flex flex-col w-full text-black">
            
            <TextMarquee
              velocity="15"
              direction="ltr"
             color="#000"
              text="CCATTTCTTCCTATTACAATGCCAACAGCAAATCTTGGAATTGGGACATCTCGCGCCAAATGAGACCGTAGAATCGATGGGAATCTGTTGAGGCTTGTGAGG"
              
            />
            <TextMarquee
              velocity="15"
              direction="rtl"
              text="CTGAAACTTCATCTCACCATGAGGCTCCACAGGATCCACAATCATTGTGAGCGGGTCTCGGCAGGCCTCCTCCGAAGGCTGGGCGGGGCACACTCCTGCCGG"
              color="#000"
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
