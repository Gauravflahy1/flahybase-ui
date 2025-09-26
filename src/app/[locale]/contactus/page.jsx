import Layout from '@/components/flahybase/Layout';
import React from 'react';

const ContactUs = () => (
  <Layout>
    <div className="w-full flex flex-col flex-grow justify-center items-center">
      <h1 className="font-proxima-nova text-5xl pt-20 text-black">
        Contact Us
      </h1>
      <p className="font-proxima-nova text-2xl font-thin mt-10 mx-20 text-center">
        Please email us at contact@flahybase.com
      </p>
      <p className="font-proxima-nova text-2xl font-thin mt-10 mx-20 text-center">
        Mailing address
      </p>
      <p className="font-proxima-nova text-2xl font-normal mt-10 mx-20 text-center">
        United States - 548 Market St #32531, San Francisco, California, 94104
      </p>
      <p className="font-proxima-nova text-2xl font-normal mt-10 mx-20 text-center">
        India - Site 3, Sector 26, Chandigarh, 160101 | 4th Floor WL2, Godrej
        Eternia, Wing A, Plot no. 70, Industrial Area Phase 1, Chandigarh, 160002
      </p>
    </div>
  </Layout>
);

export default ContactUs;