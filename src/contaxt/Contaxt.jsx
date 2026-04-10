import React, { createContext, useState } from 'react';
import { toast } from 'react-toastify';
export const BooksContaxt=createContext();



const Contaxt = ({children}) => {


      const [storeBook, setStoreBook] = useState([]);
      const [wishtedBook,setWishtedBook]=useState([]);

      const handaleWhisted=(Cruntbook) =>{
           const extidedBook = wishtedBook.find(
            (book) => book.bookId === Cruntbook.bookId
        );

        if (extidedBook) {
            toast.error("This book is already added");
        } else {
            setWishtedBook([...storeBook, Cruntbook]);
            toast.success(` ${Cruntbook.bookName} to add this whist list`)
        }

      }

    const handaleClick = (Cruntbook) => {
        const extidedBook = storeBook.find(
            (book) => book.bookId === Cruntbook.bookId
        );

        if (extidedBook) {
            toast.error("This book is already added");
        } else {
            setStoreBook([...storeBook, Cruntbook]);
            toast.success(` ${Cruntbook.bookName} to add this red list`)
        }
    };

    const data = {
        storeBook,
        setStoreBook,
        handaleClick,
        wishtedBook,
        setWishtedBook,
        handaleWhisted,
    };
    return (
        <BooksContaxt.Provider value={data}>
            {children}
        </BooksContaxt.Provider>
        
    );
};

export default Contaxt;
    
