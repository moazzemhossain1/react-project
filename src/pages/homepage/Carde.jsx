import React from 'react';
import { CiStar } from 'react-icons/ci';
import { Link } from 'react-router';



const Carde = ({book}) => {
    return (
        < div>
            
           <Link to={`/booksDitisle/ ${book.bookId}`} className="card bg-base-100  shadow-sm p-8 gap-4 border border-gray-200 ">
  <figure>
    <img className='rounded-2xl h-[300px]'
      src={book.image}
      alt="Shoes" />
  </figure>
  < div>
    <h2 className=" mt-4 rounded-full  btn font-medium text-[#23BE0A]">
        Young Adult
     < div><h2 className='btn rounded-full ml-6 text-[#23BE0A]'>Identity</h2></ div>
    </h2>
    <p className='mt-4'>{book.author}</p>
    
    <h3 className='font-bold text-[24px] text-[#131313] mt-6'>{book.bookName}</h3>
    < div className='w-full border border-gray-300 my-5'></ div>
    < div className="card-actions justify-between mt-8">
      < div className="">Fiction</ div>
      < div className=" flex gap-1 justify-center items-center">{book.rating} <CiStar  /></ div>
    </ div>
  </ div>
  </ Link>
</ div>
        
    );
};

export default Carde;