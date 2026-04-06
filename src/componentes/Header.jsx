import logo from "../assets/logo.png"

export function Header(){

return (
    <header>
        <img className="gifH" src="https://cataas.com/cat/gif" alt="GIF aleatório de gato" />
      <div className="titulo">
        <img src={logo} alt="Logo do site" width={400} />
        <h2>Explore diferentes imagens fofas para melhorar seu dia! 
         Isso é purrrrrfeito!!!</h2>
        </div> 
        <div>
        <img className="gifH" src="https://cataas.com/cat?type=small" alt="Imagem aleatória de gato" /></div>
    </header>
)}
