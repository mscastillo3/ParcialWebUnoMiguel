import React from 'react';
import Image from "next/image";
import Link from 'next/link';

type Book = {
    id : number;
    name: string;
	isbn: string;
	image: string;
}

type Editorail ={
    id: string;
    name: string;
}

type AutoresProps ={
    autores :{"id":number; 
        "birthDate":string;
        "name":string;
        "description": string;
        "image":string;
        "books": Book[];
        "editorial":Editorail}[];
    EliminarAutor: (authorId: number) => void;
} 



const CartaAutor  = ({autores, EliminarAutor}: AutoresProps) =>{

    const Eliminar = (authorId: number) => {
    
        EliminarAutor(authorId);
    
}
    



    return(
        <div className='grid grid grid-cols-8 gap-4 '>
            {autores.map((autor, idx) => {

               return( <div  className="bg-gray-900 pb-2 items-end rounded-xl"key= {autor.id}>
                <img src={autor.image} alt={autor.name} width={100} height={120} className="bg-gray-100 items-end rounded-xl"/>
               <h3 className='px-2 text-lg font-semibold '>{autor.name}</h3>
               <button   onClick={() => Eliminar(autor.id)} className= "px-2">Eliminar</button>
               <Link  href={`/editar/${autor.id}`} className= "px-2">Editar</Link>
               
               </div>

               )
                
            })}
            
        </div>
    )
}

export default CartaAutor;