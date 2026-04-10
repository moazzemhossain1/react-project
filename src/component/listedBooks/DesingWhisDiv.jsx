import React from 'react';

const DesingWhisDiv = ({book}) => {
    return (
        <div className='container mx-auto border border-gray-200 rounded-s-2xl h-[277px]  flex items-center gap-4 '>
            <div className='p-6 shadow-2xl rounded-2xl m-3'>
             <img src={book.image} className='w-[150px] h-[200px]' alt="" />
            </div>
             <div className='pr-20 space-y-4'>
                <h2 className='font-bold text-2xl '>{book.bookName}</h2>
                <h3 className='font-medium text-[16px] text-[#131313]'>by:{book.author}</h3>
                <p className='py-1  shadow-2xs  border border-t-2 border-b-2' >{book.category}</p>
               </div>
                <div className='space-y-2'>
               
                <p className='font-extrabold'><span className='font-medium'>Number of Page</span>: {book.totalPages}</p>
                <p className='font-extrabold'><span className='font-medium'>Publisher</span>: {book.publisher}</p>
                <p className='font-extrabold'><span className='font-medium'>Year of Publishing</span>: {book.yearOfPublishing}</p>
                <p className='font-extrabold'><span className='font-medium'>Reting</span>: {book.rating}</p>
                </div>

               <div >
                 <div className='flex gap-2 '>
                    <button className=' btn'>{book.category}</button>
                    <button className=' btn'>{book.rating}</button>
                    <button className=' btn btn-success'>Veie Ditieles</button>
                </div>
               </div>
        </div>
    );
};

export default DesingWhisDiv;