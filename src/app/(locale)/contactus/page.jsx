import Layout from '@/components/flahybase/Layout';
import React from 'react';

const email = process.env.NEXT_PUBLIC_APP_CONTACT_EMAIL || "contact@flahyhealth.com";

const ContactUs = () => (
  <Layout>
    <div className="w-full flex flex-col flex-grow justify-center items-center">
      <h1 className="font-proxima-nova text-5xl pt-20 text-black">
        Contact Us
      </h1>
      <p className="font-proxima-nova text-2xl font-thin mt-10 mx-20 text-center">
        Please email us at {email}
      </p>
      <p className="font-proxima-nova text-2xl font-thin mt-10 mx-20 text-center">
        Mailing address
      </p>
      <p className="font-proxima-nova text-2xl font-normal mt-10 mx-20 text-center">
        United States - 548 Market St #32531, San Francisco, California, 94104
      </p>
      <p className="font-proxima-nova text-2xl font-normal mt-10 mx-20 text-center">
        India - Suite 438, W4-G, 4th Floor, Godrej
        Eternia, Wing A, Plot no. 70, Industrial Area Phase 1, Chandigarh, 160002
      </p>
    </div>
  </Layout>
);

export default ContactUs;