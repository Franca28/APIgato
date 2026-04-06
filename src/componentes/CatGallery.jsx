
import '../styles/catGallery.css';
import { CatCard } from './CatCard';

export function CatGallery({ cats }) {

    return(
        <>
            <h2 className='TituloGallery'>• Galeria de gatos gerados anteriormente •</h2>
            <div className="gallery-container">
                {cats.map((url, index) => (
                    <CatCard key={index} url={url} />
                ))}
            </div>
        </>
    )
  
}