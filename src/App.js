import { useState , useEffect } from "react";
import Pictures from "./components/Pictures";
import SearchImg from "./SearchImg";

function App() {
  const [img,setImg] = useState([]);
  const [term,setTerm] = useState('');
  const [loading,setLoading] = useState(true)

  const REACT_APP_PICTURES_API_KEY = process.env.REACT_APP_PICTURES_API_KEY

  useEffect(() => {
    fetch(`https://pixabay.com/api/?key=${REACT_APP_PICTURES_API_KEY}&q=${term}&image_type=photo`)
      .then(res => res.json())
      .then(data => {
        setImg(data.hits);
        setLoading(false)
      })
      .catch(error => console.error(error));
  }, [term]); 
  

  return (
    <>
      <div className=" m-auto mt-12 mb-12">
        <SearchImg search={setTerm}/>
      </div>
      <div className="w-2/2">
        <ul className="flex flex-wrap">
        {!loading  ?(
            img.map((image,index) =>(
            <Pictures key={index} image={image} like={image.likes} views={image.views} user={image.user}/>
            
            ))
        ): <h2 className="m-auto mt-36  font-semibold text-[36px] ">Loading...</h2>
          
        }
        </ul>
      </div>
    </>
  );
}

export default App;
