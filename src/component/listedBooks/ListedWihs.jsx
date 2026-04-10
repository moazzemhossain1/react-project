import React, { useContext } from 'react';
import { BooksContaxt } from '../../contaxt/Contaxt';
import DesingWhisDiv from './DesingWhisDiv';

const ListedWihs = () => {
    const {wishtedBook}=useContext(BooksContaxt);
        console.log(wishtedBook)
    return (
        <div className='flex flex-col gap-4'>
              {
                wishtedBook.map((book,ind) =>(
                    <DesingWhisDiv key={ind} book={book}></DesingWhisDiv>
                )
                 )
            }
        </div>
    );
};

export default ListedWihs;