import React, { useContext, useState } from 'react';
import { useLoaderData, useParams } from 'react-router';
import { BooksContaxt } from '../../contaxt/Contaxt';



const BooksDitiles = () => {
    const {bookId}=useParams();
    // console.log(bookId);
    const books=useLoaderData();
    // console.log(books);
    const expactedBooks=books.find((book) => book.bookId == bookId);
    // console.log(expactedBooks);
    const contextBook=useContext(BooksContaxt);
    const {handaleClick,handaleWhisted}=contextBook
    console.log(contextBook,"contaextBooks")

   
    
    
    return (
     <div>
        <div className='grid grid-cols-2 container p-20 shadow-2xl my-10 mx-auto'>
            <div>
                <img src={expactedBooks.image} className='h-[600px] p-10  shadow-2xl'  alt="" />
            </div>
            <div className='pr-20 space-y-4'>
                <h2 className='font-bold text-2xl '>{expactedBooks.bookName}</h2>
                <h3 className='font-medium text-[16px] text-[#131313]'>by:{expactedBooks.author}</h3>
                <p className='py-1  shadow-2xs  border border-t-2 border-b-2' >{expactedBooks.category}</p>
               
                <div className='space-y-2'>
                <p> <span className='font-bold'>Review: </span>{expactedBooks.review}</p>
                <p className='font-extrabold'><span className='font-medium'>Number of Page</span>: {expactedBooks.totalPages}</p>
                <p className='font-extrabold'><span className='font-medium'>Publisher</span>: {expactedBooks.publisher}</p>
                <p className='font-extrabold'><span className='font-medium'>Year of Publishing</span>: {expactedBooks.yearOfPublishing}</p>
                <p className='font-extrabold'><span className='font-medium'>Reting</span>: {expactedBooks.rating}</p>
                </div>
                <div className='flex justify-center items-center gap-2'>
                    <button onClick={()=> handaleClick(expactedBooks)} className='btn'>Read</button>
                    <button onClick={() => handaleWhisted(expactedBooks)} className=' btn btn-success'>Wishlist</button>
                </div>
               
    
                

            

                

            </div>

        </div>

      
           
    

    
    
      </div>

    );
};

export default BooksDitiles;