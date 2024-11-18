export default function UploadReport() {
  return (
    <div className='p-6'>
      <h1 className='text-lg font-bold mb-4'>Upload Report</h1>
      <form className='space-y-4'>
        <div>
          <label className='block mb-1 font-medium'>Report Name</label>
          <input
            type='text'
            className='w-full border rounded p-2'
            placeholder='Enter report name'
          />
        </div>
        <div>
          <label className='block mb-1 font-medium'>Upload File</label>
          <input
            type='file'
            className='w-full border rounded p-2'
          />
        </div>
        <button className='bg-blue-500 text-white px-4 py-2 rounded'>
          Upload
        </button>
      </form>
    </div>
  );
}
