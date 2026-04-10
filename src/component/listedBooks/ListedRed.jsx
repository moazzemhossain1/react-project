import React, { useContext } from 'react';
import DesinReddiv from './DesinReddiv';
import { BooksContaxt } from '../../contaxt/Contaxt';

const ListedRed = () => {




    const {storeBook}=useContext(BooksContaxt);
        console.log(storeBook,)
    return (
        <div  className='flex flex-col gap-4 '>
            {
                storeBook.map((book,ind) =>(
                    <DesinReddiv key={ind} book={book}></DesinReddiv>
                )
                 )
            }
        </div>
    );
};

export default ListedRed;