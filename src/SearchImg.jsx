import React,{useState} from 'react'


function SearchImg({search}) {
    const [text,SetText] = useState('');

    const onSubmit = (e) =>{
      e.preventDefault();
      search(text)
    }

  return (
    <div className='w-[480px] m-auto'>
        <form onSubmit={onSubmit}>
            <input 
                className='w-96 border-2 rounded-tl-[13px] border-r-none border-gray-400 p-1 border-r-none '
                type="text" 
                placeholder='search...'
                value={text}
                onChange={e => SetText(e.target.value)} 
            />
            <button type='submit' className=' border-2 rounded-sm border-l-none border-gray-400 bg-green-400 w-16 h-9 text-white 
            font-bold tracking-wider'>search</button> 
        </form>
      
    </div>
  )
}

export default SearchImg
