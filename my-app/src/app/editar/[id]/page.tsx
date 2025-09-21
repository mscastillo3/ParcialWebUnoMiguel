"use client"
import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
export default function EditarAutor() {
    const router = useRouter();
    const params = useParams();
    const authorId = params.id;

    const [formData, setFormData] = useState({
        birthDate: '',
        description: '',
        image: '',
        name: '',
    });

    const [loading, setLoading] = useState(true);
    
    useEffect(() => {
    if (authorId) {
      fetch(`http://127.0.0.1:8080/api/authors/${authorId}`)
        .then(response => response.json())
        .then(autor => {
          setFormData({
            birthDate: autor.birthDate,
            description: autor.description,
            image: autor.image,
            name: autor.name
          });
        });
    }
  }, [authorId]);

  const handleChange = (e: { target: { name: any; value: any; }; }) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };



  const actualizarAutor = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const response = await fetch(`http://127.0.0.1:8080/api/authors/${authorId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        router.push('/authors');
      } else {
        alert('Error al actualizar el autor');
      }
    } catch (error) {
    }
  };



  return(<div className="min-h-screen px-10 py-10 bg-sky-50">
        <div className="flex min-w-full rounded-xl bg-gray-900 py-4">
        <form onSubmit={actualizarAutor}>
            <div className="flex  py-4">
                < h3 className="px-2"> birthDate: </h3>
                <input name="birthDate" onChange={handleChange} required value={formData.birthDate} type="date" className=" px-1 bg-sky-50 rounded-xl text-gray-900"/>
            </div>
            <div className="flex min-w-full py-4">
                < h3 className="px-2"> description: </h3>
                <input name="description" onChange={handleChange} required value={formData.description} className="px-1 h   bg-sky-50 rounded-xl text-gray-900"/>
            </div>
            <div className="flex  py-4">
                < h3 className="px-2"> image: </h3>
                <input name="image"  type=""value={formData.image} required  onChange={handleChange} className="px-1 bg-sky-50 rounded-xl text-gray-900"/>
            </div>
            <div className="flex  py-4">
                < h3 className="px-2"> name: </h3>
                <input name="name"  type="text" required onChange={handleChange} value={formData.name}   className="px-1 bg-sky-50 rounded-xl text-gray-900"/>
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