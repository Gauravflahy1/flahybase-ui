export default function AddFlahyRecoveryOrder({ onClose }) {
  return (
    <div className='fixed inset-0 bg-gray-800 bg-opacity-50 flex items-center justify-center p-4'>
      <div className='bg-white rounded-lg w-full max-w-3xl p-6 shadow-lg'>
        <div className='bg-gray-100 flex items-center justify-center p-4'>
          <div className='bg-white shadow-lg rounded-lg w-full max-w-2xl p-6'>
            <div className='flex justify-between items-center mb-4'>
              <h2 className='text-xl font-semibold'>
                Add Flahy Recovery Order
              </h2>
              <button
                onClick={onClose}
                className='text-green-500 hover:text-green-700 text-xl'>
                &times;
              </button>
            </div>
            <form>
              <div className='grid grid-cols-1 md:grid-cols-2 gap-4 mb-4'>
                <div className='col-span-2 flex items-center'>
                  <input
                    type='text'
                    placeholder='Enter Patient Phone Number/Flahy ID'
                    className='flex-1 border border-gray-300 p-2 rounded-l-md'
                  />
                  <button className='bg-black text-white px-4 py-2 rounded-r-md'>
                    Look up
                  </button>
                </div>
                <input
                  type='text'
                  placeholder='Enter Source ID'
                  className='border border-gray-300 p-2 rounded'
                />
                <select
                  className='border border-gray-300 p-2 rounded'
                  defaultValue=''>
                  <option
                    value=''
                    disabled>
                    Select Cancer Type
                  </option>
                  <option>Type 1</option>
                  <option>Type 2</option>
                </select>
                <input
                  type='text'
                  placeholder='Enter First Name'
                  className='border border-gray-300 p-2 rounded'
                />
                <input
                  type='text'
                  placeholder='Enter Middle Name'
                  className='border border-gray-300 p-2 rounded'
                />
                <input
                  type='text'
                  placeholder='Enter Last Name'
                  className='border border-gray-300 p-2 rounded'
                />
                <input
                  type='email'
                  placeholder='Enter Email'
                  className='border border-gray-300 p-2 rounded'
                />
                <select
                  className='border border-gray-300 p-2 rounded'
                  defaultValue=''>
                  <option
                    value=''
                    disabled>
                    Select Gender
                  </option>
                  <option>Male</option>
                  <option>Female</option>
                  <option>Other</option>
                </select>
                <input
                  type='date'
                  className='border border-gray-300 p-2 rounded'
                />
              </div>
              <textarea
                placeholder='Enter Description'
                className='w-full border border-gray-300 p-2 rounded h-24'
              />
              <div className='flex justify-end mt-4'>
                <button
                  type='submit'
                  className='bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded'>
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
