import HalvorsenAttractorComponent from './component/HalvorsenAttractorComponent';

const Discovery = () => {
  return (
    <div className="flex flex-wrap sm:flex-nowrap bg-[#070B27] h-screen relative">
      <div className="flex-grow z-10">
        <HalvorsenAttractorComponent />
      </div>
      <div className="absolute bg-transparent top-0 right-0 h-full text-white flex justify-center items-center max-w-[30%]"
      >
        <div className="text-lg bg-gray-300/5 h-full backdrop-blur-sm p-5 px-7 shadow-3xl top-0 right-0 justify-center items-center text-white flex flex-col z-10 border-2 border-[#ffffff05] self-center bg-white/10 shadow-3xlbg-white/10">
          <p className="mb-4">
            Flahy is continuously refining and expanding FlahyBase, a digital biology platform that processes large-scale -omics and medical imaging data of individuals and populations in an interconnected manner, to generate novel insight that is relevant to target discovery, target validation, prognosis, & clinical management.
          </p>
          <p>
            Flahy is interested in collaborations that leverage FlahyBase. For further discussion, please email <a href="mailto:contact@flahybase.com" className="text-white-600 font-bold">contact@flahybase.com</a> with the subject “Collaboration”.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Discovery;
