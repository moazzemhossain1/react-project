import React from 'react';
import { BooksContaxt } from '../../contaxt/Contaxt';
import { useContext } from 'react';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import ListedRed from '../../component/listedBooks/ListedRed';
import ListedWihs from '../../component/listedBooks/ListedWihs';

const Books = () => {

    const []

    const {storeBook,wishtedBook}=useContext(BooksContaxt);
    console.log(storeBook,wishtedBook,"Mye stoted bools list")
    return (
        


        <div className='container mx-auto mt-10 my-3'>

 <div className='flex justify-center space-y-4'>
             <div className="dropdown dropdown-start">
              <div tabIndex={0} role="button" className="btn m-1">Click ⬇️</div>
              <ul tabIndex="-1" className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
                <li><a>Item 1</a></li>
                <li><a>Item 2</a></li>
              </ul>
            </div>
        </div>           
    
           
             <Tabs>
    <TabList>
      <Tab >Read List</Tab>
      <Tab>Wish List</Tab>
    </TabList>

    <TabPanel>
      <ListedRed></ListedRed>
    </TabPanel>
    <TabPanel>
      <ListedWihs></ListedWihs>
    </TabPanel>
  </Tabs>
        </div>
    );
};

export default Books;