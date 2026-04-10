import React, { use } from 'react';
import Carde from './Carde';




const booksPrommis=fetch('/booksData.json' ).then((res) => (res.json()));
// console.log(booksPrommis)
const Allboks = () => {
    const books=use(booksPrommis);
    console.log(books)
    return (
        <div className='container mx-auto my-10 '>
            <h3 className='font-bold text-3xl text-center'>Books : {books.length}</h3>
            <div className='grid grid-cols-1 place-items-center gap-20 md:grid-cols-2 lg:grid-cols-3 '>
                 {
                
                     books.map((book, index) => { 
                    return <Carde index
                    key={index} book={book}></Carde>
                   })

                   
                

            
            }
            </div>
           

            
        </div>
    );
};

export default Allboks;