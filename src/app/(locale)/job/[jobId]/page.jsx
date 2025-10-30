'use client';
import React from "react";
import { useParams } from "next/navigation";
import { Layout } from "antd";
import NavigationBar from "@/components/mainNavigationBar";
import AppFooter from "@/components/Footer";

const { Header, Content, Footer } = Layout;

const jobPostings = [
  {
    id: "computational-biologist",
    jobTitle: "Computational Biologist",
    linkedinpostinglink: "https://www.linkedin.com/jobs/view/4083817567/",
    about:
      "Flahy is a biotechnology company that develops artificial intelligence driven detection & diagnostics products for Precision Oncology...",
    positionDescription: "Work on precision diagnostic product line...",
    positionResponsibilities: [
      "Conducting product focused Research and Development...",
      "Maintain and continue to develop in-house developed -omics data analysis algorithms...",
      "Exploration and deployment of external algorithms...",
      "Work with team members at Flahy to develop the computational platform...",
      "Multi-task in a fast-paced environment.",
    ],
    minimumRequirements: [
      "An MSc. or a Ph.D. in biological sciences, computational biology, mathematics, statistics, computer science or related quantitative field...",
      "Strong research & development experience in either an academic or an industrial setting.",
      "Credible publications are a plus.",
    ],
    contactEmail: "contact@flahyhealth.com",
    emailSubject: "CBFHY",
  },
  {
    id: "data-scientist",
    jobTitle: "Data Scientist: ML Engineer",
    linkedinpostinglink: "https://www.linkedin.com/jobs/view/4102189254/",
    about:
      "Flahy is a biotechnology company that develops AI driven detection & diagnostics products for Precision Oncology...",
    positionDescription:
      "Flahy is seeking a Data Scientist / Machine Learning engineer...",
    positionResponsibilities: [
      "Conducting product focused Research and Development...",
      "Design and train machine learning models...",
      "Maintain and continue to develop in-house developed -omics data analysis software...",
      "Exploration and deployment of external algorithms...",
      "Work with team members at Flahy to develop the computational platform...",
      "Multi-task in a fast-paced environment.",
    ],
    minimumRequirements: [
      "An MSc. or a Ph.D. in mathematics, statistics, physics, computer science, biomedical engineering, or related field...",
      "Research experience in mathematics, theoretical physics, or machine/statistical learning.",
      "Credible publications or preprints are a plus.",
    ],
    contactEmail: "contact@flahyhealth.com",
    emailSubject: "MLFHY",
  },
];

const JobPosting = () => {
  const params = useParams();
  const { jobId } = params;

  const job = jobPostings.find((job) => job.id === jobId);

  return (
    <Layout className="flex flex-col font-futura min-h-screen bg-white">
      <Header className="flex w-full p-0 bg-white">
        <NavigationBar />
      </Header>
      <Content className="bg-white px-10 py-10 flex flex-col justify-center items-center">
        {!job ? <div>Job not found</div> : <div className="flex flex-col bg-[#F1F1EF] shadow-md shadow-[#dbdbd9] w-full md:w-10/12">
          <p className="font-proxima-nova text-3xl font-thin ml-6 mt-6">
            {job.jobTitle}
          </p>
          <p className="font-proxima-nova text-2xl font-thin mx-6 mt-6">About</p>
          <p className="font-proxima-nova text-base font-thin mt-2 mx-6">{job.about}</p>

          <p className="font-proxima-nova text-2xl font-thin mx-6 mt-6">
            Position Responsibilities
          </p>
          <ul className="list-disc ml-10">
            {job.positionResponsibilities.map((item, index) => (
              <li key={index} className="font-proxima-nova text-base font-thin mt-2">
                {item}
              </li>
            ))}
          </ul>

          <p className="font-proxima-nova text-2xl font-thin mx-6 mt-6">
            Minimum Requirements
          </p>
          <ul className="list-disc ml-10">
            {job.minimumRequirements.map((item, index) => (
              <li key={index} className="font-proxima-nova text-base font-thin mt-2">
                {item}
              </li>
            ))}
          </ul>

          <p className="font-proxima-nova text-base font-thin mt-10 mb-6 mx-6">
            If interested please apply{" "}
            <a
              className="text-blue-500"
              href={job.linkedinpostinglink}
              target="_blank"
              rel="noopener noreferrer"
            >
              here
            </a>{" "}
            or email{" "}
            <a
              className="text-blue-500"
              href={`mailto:${job.contactEmail}?subject=${job.emailSubject}`}
            >
              {job.contactEmail}
            </a>{" "}
            with subject &quot;{job.emailSubject}&quot;.
          </p>
        </div>}
      </Content>
      <Footer className="p-0 bg-white">
        <AppFooter />
      </Footer>
    </Layout>
  );
};

export default JobPosting;
