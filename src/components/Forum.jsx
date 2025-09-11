function Forum() {
  return (
    <div className='bg-amber-50 m-5 p-8 rounded-lg shadow-lg'>
      <h3 className='flex items-center justify-center mb-6 font-sacramento text-3xl sm:text-5xl md:text-6xl text-[#6B4E71] text-center'>
        Tell me what you need!
      </h3>
      <form
        name='contact'
        method='POST'
        data-netlify='true'
        className='flex flex-col items-center justify-center w-full max-w-md mx-auto px-4'
      >
        <input type='hidden' name='form-name' value='contact' />

        <input
          name='name'
          type='text'
          placeholder='Name'
          className='w-full h-12 border-b border-[#6B4E71] m-2 p-2 text-[#6B4E71] bg-transparent focus:outline-none text-base sm:text-lg'
        />
        <input
          name='email'
          type='email'
          placeholder='Email'
          className='w-full h-12 border-b border-[#6B4E71] m-2 p-2 text-[#6B4E71] bg-transparent focus:outline-none text-base sm:text-lg'
        />
        <input
          name='phone'
          type='text'
          placeholder='Phone Number'
          className='w-full h-12 border-b border-[#6B4E71] m-2 p-2 text-[#6B4E71] bg-transparent focus:outline-none text-base sm:text-lg'
        />
        <textarea
          name='message'
          placeholder="Tell me what kind of cake you'd like"
          className='w-full h-32 border-b border-[#6B4E71] m-2 p-2 text-[#6B4E71] bg-transparent focus:outline-none text-base sm:text-lg resize-none'
        ></textarea>

        <button
          className='mt-6 bg-[#6B4E71] rounded-lg text-white font-bold text-lg sm:text-2xl px-6 py-3 hover:bg-[#583c5a] w-full sm:w-auto'
          type='submit'
        >
          Submit
        </button>
      </form>
    </div>
  );
}

export default Forum;
