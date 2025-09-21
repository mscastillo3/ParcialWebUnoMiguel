"use client"
import Image from "next/image";
import CartaAutor from "../Components/CartaAutor";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from 'next/navigation';


export default function Home() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    birthDate: '',
    description: '',
    image: '',
    name:  '',
    });
  const handleChange = (e: { target: { name: any; value: any; }; }) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
        ...prev,
        [name]: value,
    }));
    };

    const guardarAutor = async (e: React.FormEvent) => {
  e.preventDefault(); 
  
  try {
    const response = await fetch('http://127.0.0.1:8080/api/authors', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: formData.name,
        description: formData.description,
        birthDate: formData.birthDate,
        image: formData.image || 'https://via.placeholder.com/150' 
      }),
    });

    if (response.ok) {
      router.push('/');
    } else {
      alert('Error al crear el autor');
    }
  } catch (error) {
    console.error('Error:', error);
    alert('Error de conexión');
  }
};
   
    return (
    <div className="min-h-screen px-10 py-10 bg-sky-50">
        <div className="flex min-w-full rounded-xl bg-gray-900 py-4">
        <form onSubmit={guardarAutor}>
            <div className="flex  py-4">
                < h3 className="px-2"> birthDate: </h3>
                <input name="birthDate" onChange={handleChange} required  type="date" className=" px-1 bg-sky-50 rounded-xl text-gray-900"/>
            </div>
            <div className="flex min-w-full py-4">
                < h3 className="px-2"> description: </h3>
                <input name="description" onChange={handleChange} required  className="px-1 h   bg-sky-50 rounded-xl text-gray-900"/>
            </div>
            <div className="flex  py-4">
                < h3 className="px-2"> image: </h3>
                <input name="image"   required  onChange={handleChange} className="px-1 bg-sky-50 rounded-xl text-gray-900"/>
            </div>
            <div className="flex  py-4">
                < h3 className="px-2"> name: </h3>
                <input name="name"  type="text" required onChange={handleChange}    className="px-1 bg-sky-50 rounded-xl text-gray-900"/>
            </div>
            <div className="flex px-2 py-4">
              <div className=" px-2 "> 
                 <button 
                    type="submit" 
                    className="px-2 bg-green-600 text-white rounded-xl"
                    > Guardar
                </button>
                 </div>
             <div className=" px-2 "> 
            
                  <Link href = "/authors"
              className="px-2 py-1 bg-green-600 text-white rounded-xl"
              > Atras
                </Link>
        </div>
            </div>
        </form>
        </div>
        
    
    </div>)


}
