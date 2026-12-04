import React, { useState } from 'react'
import './App.css'

function CharacterForm(){
  const [imie, setImie] = useState("");
  const [rasa, setRasa] = useState("");
  const [klasa, setKlasa] = useState("");
  const [poziom, setPoziom] = useState(Number);
  const [opis, setOpis] = useState("");
  const [publiczna, setPubliczna] = useState(true);

  function handleSubmit(event:React.SubmitEvent){
    event.preventDefault();

    if(imie.length < 3){
      console.log("Imie za krotkie.")
    }
    else if(imie.length > 20){
      console.log("Imie za dlugie.")
    }
    else{
      console.log("sukces")
    }

    if(rasa !== "brak"){
      console.log("sukces");
    }

    if(klasa != "brak"){
      console.log("sukces");
    }

    if(poziom < 1 || poziom > 100){
      console.log("poziom musi byc z zakresu 1-100")
    }
    else if(!Number.isInteger(poziom)){
      console.log("liczba musi byc liczba calkowita");
    }

    if(opis.length > 200){
      console.log("opis moze zawierac max 200 znakow.")
    }


  }

  return(
    <div>
      <form onSubmit={handleSubmit}>
        <label htmlFor="imie">Imię</label>
        <input type="text" name="imie" id="imie" value={imie} onChange={(event) => setImie(event.target.value)} /><br />

        <label htmlFor="rasa">Rasa</label>
        <select name="rasa" id="rasa" value={rasa} onChange={(event) => setRasa(event.target.value)}>
          <option value="brak">---Wybierz---</option>
          <option value="czlowiek">Człowiek</option>
          <option value="elf">Elf</option>
          <option value="krasnolud">Krasnolud</option>
          <option value="ork">Ork</option>
        </select><br />

        <label htmlFor="klasa">Klasa</label>
        <select name="klasa" id="klasa" value={klasa} onChange={(event) => setKlasa(event.target.value)}>
          <option value="brak">---Wybierz---</option>
          <option value="wojownik">Wojownik</option>
          <option value="mag">Mag</option>
          <option value="lucznik">Łucznik</option>
        </select><br />

        <label htmlFor="poziom">Poziom</label>
        <input type="number" name="poziom" id="poziom" value={poziom} onChange={(event) => setPoziom(Number(event.target.value))} /><br />

        <label htmlFor="opis">Opis</label>
        <textarea name="opis" id="opis" value={opis} onChange={(event) => setOpis(event.target.value)}></textarea><br />

        <label htmlFor="publiczna">Postać publiczna</label><input type="checkbox" name="publiczna" id="publiczna" checked={publiczna} onChange={() => setPubliczna(!publiczna)}/><br />

        <button type="submit">Utwórz postać</button>
      </form>
    </div>
  )
}

function App() {
  return (
    <div>
      <CharacterForm />
    </div>
  )
}

export default App
