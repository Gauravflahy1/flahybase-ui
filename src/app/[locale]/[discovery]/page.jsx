import HalvorsenAttractorComponent from './component/HalvorsenAttractorComponent';

const Discovery = () => {
  return (
    <div className="flex flex-wrap sm:flex-nowrap bg-[#070B27] h-screen relative">
      <div className="flex-grow">
        <HalvorsenAttractorComponent />
      </div>
      <div className="bg-[#070B27] top-0 right-0 max-w-[650px] h-fit sm:h-full text-white flex justify-center items-center z-10">
        <div className="text-section top-0 right-0 h-fit justify-center items-center text-white flex flex-col z-10 border-2 border-[#ffffff05] self-center bg-white/10 px-7 shadow-3xlbg-white/10 backdrop-blur-md rounded-md m-8 p-4">
          <p className="mb-4">
            Flahy has developed a FlahyBase, a computational platform that processes large-scale -omics and medical imaging data of individuals and populations in an interconnected manner, to generate novel insight that is relevant to target discovery, target validation, prognosis, & clinical management.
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
