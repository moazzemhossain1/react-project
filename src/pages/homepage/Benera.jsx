import React from 'react';
import boleImae from '../../assets/pngwing 1.png'

const Benera = () => {
    return (
        <div>
        <div className="hero bg-base-200 min-h-[70vh] rounded-2xl my-10 container mx-auto ">
            <div className="hero-content w-full flex-col justify-between items-center lg:flex-row-reverse">
    <img
      src={boleImae}
    />
    <div>
      <h1 className="text-5xl font-bold">Books to freshen up <br /> your bookshelf</h1>
      
      <button className="btn btn-success mt-4">View The List</button>
    </div>
  </div>
</div>
        </div>
    );
};

export default Benera;