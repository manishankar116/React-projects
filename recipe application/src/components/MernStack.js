import React, { useState } from 'react'

const MernStack = () => {
    const [image, setImage] = useState(null)
    const [url, setUrl] = useState("");
    const [loading, setLoading] = useState(false);
    const [preview, setPreview] = useState(null);

    const CLOUD_NAME='manishankar0330'
    const API_KEY='825686316352484'
    const API_SECRET='825686316352484'
    const UPLOAD_PRESET='y8at2vut'

    const upload =async(e) => {
        e.preventDefault();
        const data = new FormData();
        data.append("file", image);
        data.append(
            "upload_preset",
            UPLOAD_PRESET
        );
        data.append("cloud_name", CLOUD_NAME);
        data.append("folder", "Cloudinary-React");
        try {
            const response = await fetch(
              `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
              {
                method: "POST",
                body: data,
              }
            );
            const res = await response.json();
            console.log(res);
            
            setUrl(res.public_id);
            setLoading(false);
          } catch (error) {
            setLoading(false);
        }
        
    }

    const handleImageChange = (event) => {
        const file = event.target.files[0];
        setImage(file);
    
        const reader = new FileReader();
        reader.readAsDataURL(file);
    
        reader.onload = () => {
          setPreview(reader.result);
        };
      };


    return(
        <div>
           <input type='file' onChange={handleImageChange}  />
           <img className=' w-20 h-auto' src={preview} />
           <button onClick={upload}>Upload</button>
        </div>
    )
}

export default MernStack