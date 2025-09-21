 "use client"
import Image from "next/image";
import CartaAutor from "../Components/CartaAutor";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function Home() {
 const [Autores, setAutores] = useState(null);

    useEffect(() => {
      fetch("http://127.0.0.1:8080/api/authors")
        .then((response) => response.json())
        .then((autores) => {
          setAutores(autores);
        });
    }, []);
  

  const eliminarAutor = async (authorId: number) => {
  try {
    const response = await fetch(`http://127.0.0.1:8080/api/authors/${authorId}`, {
      method: 'DELETE',
    });
    
    if (response.ok) {
      setAutores((prevAutores: any) => 
        prevAutores.filter((autor: any) => autor.id !== authorId)
      );
    } 
     else {
      alert('Error al eliminar el autor');
    }
    } catch (error) {
      
    }
  };

  

    if (Autores != null)
      return (
      <div className="min-h-screen px-10 py-10 bg-sky-50">
        
        <CartaAutor autores={Autores} EliminarAutor={eliminarAutor} />
        <div className=" py-5 bg-sky-50">
          <Link href={"/crear"} className=" bg-green-600 px-2 py-1 rounded-xl">Crear Autor</Link>
        </div>
      </div>
      );

    }