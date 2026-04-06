import { useEffect, useState } from "react";
import { FeaturedCat } from "./FeaturedCat";

export function ControlPanel({ onAddCat }) {
  const [tags, setTags] = useState([]);
  const [selectedCat, setSelectedCat] = useState("");
  const [selectedTag, setSelectedTag] = useState("");
  const [selectedText, setSelectedText] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [catImageUrl, setCatImageUrl] = useState("");

  useEffect(() => {
    fetchTags();
  }, []);

  async function fetchTags() {
    try {
      setError("");
      const response = await fetch("https://cataas.com/api/tags");
      const data = await response.json();
      setTags(data);
    } catch (err) {
      setError("Erro ao carregar as tags.");
    }
  }

  async function fetchCat() {
    try {
      setError("");
      setLoading(true);
      setCatImageUrl("")
      let url = "https://cataas.com/cat";
      if (selectedFilter) url += `?filter=${selectedFilter}`;
      if (selectedCat === "gif") url += "/gif";
      if (selectedTag) url += `/${selectedTag}`;
      if (selectedText) url += `/says/${selectedText}`;
      url += `${url.includes('?') ? '&' : '?'}t=${Date.now()}`;
      setCatImageUrl(url);
      if (onAddCat) onAddCat(url);
      setLoading(false);
    } catch (err) {
      setError("Erro ao carregar os gatos.");
      setLoading(false);
    }
  }

  return (
    <div className="main">
      <div className="container">
        <select
          id="type"
          value={selectedCat}
          onChange={(e) => setSelectedCat(e.target.value)}
        >
          <option value="">Imagem</option>
          <option value="gif">GIF</option>
        </select>

        <select
          id="tag"
          value={selectedTag}
          onChange={(e) => setSelectedTag(e.target.value)}
        >
          <option value="">Selecione uma tag</option>
          {tags.map((tag) => (
            <option key={tag} value={tag}>
              {tag}
            </option>
          ))}
        </select>

        <select
          id="filter"
          value={selectedFilter}
          onChange={(e) => setSelectedFilter(e.target.value)}
        >
          <option value="">Sem filtro</option>
          <option value="mono">Mono</option>
          <option value="negate">Negate</option>
          <option value="custom">Custom</option>
        </select>

        <input
          type="text"
          placeholder="Digite uma frase..."
          value={selectedText}
          onChange={(e) => setSelectedText(e.target.value)}
        />

        <button onClick={fetchCat}>Gerar gato</button>
      </div>
      {loading && <p>Carregando...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
      {catImageUrl && <FeaturedCat url={catImageUrl}/>}
    </div>
  );
}
