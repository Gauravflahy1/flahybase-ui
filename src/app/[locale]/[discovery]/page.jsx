import HalvorsenAttractorComponent from './component/HalvorsenAttractorComponent';

const Discovery = () => {
  return (
    <div className="flex bg-[#070B27] h-screen relative">
      <div className="relative flex-grow">
        <HalvorsenAttractorComponent />
      </div>
      <div className="absolute top-0 right-0 w-[500px] h-full text-white flex flex-col justify-center items-center z-10">
        <div className="bg-white/10 backdrop-blur-md rounded-md m-8 p-4">
          <p className="mb-4">
            Flahy has developed a FlahyBase, a computational platform that processes large-scale -omics and medical imaging data of patients and populations in an interconnected manner, to generate novel insight that is relevant to target discovery, target validation, prognosis, & clinical management.
          </p>
          <p>
            Flahy is interested in collaborations that leverage FlahyBase. For further discussion, please email <a href="mailto:contact@flahybase.com" className="text-blue-600">contact@flahybase.com</a> with the subject “Collaboration”.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Discovery;
