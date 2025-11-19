import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.min.js';

function App() {
    const [kwiaty, setKwiaty] = useState(true)
    const [zwierzeta, setZwierzeta] = useState(true)
    const [samochody, setSamochody] = useState(true)
    const [dane, setDane] = useState(
        [  {id: 0, alt: "Mak", filename: "obraz1.jpg", category:1, downloads: 35},
            {id: 1, alt:"Bukiet", filename: "obraz2.jpg", category: 1, downloads: 43},
            {id: 2, alt:"Dalmatyńczyk", filename: "obraz3.jpg", category:2, downloads: 2},
            {id: 3, alt:"Świnka morska", filename: "obraz4.jpg", category:2, downloads: 53},
            {id: 4, alt:"Rotwailer", filename: "obraz5.jpg", category:2, downloads: 43},
            {id: 5, alt:"Audi", filename: "obraz6.jpg", category:3, downloads: 11},
            {id: 6, alt:"kotki", filename: "obraz7.jpg", category:2, downloads: 22},
            {id: 7, alt:"Róża", filename: "obraz8.jpg", category:1, downloads: 33},
            {id: 8, alt:"Świnka morska", filename: "obraz9.jpg", category:2, downloads: 123},
            {id: 9, alt:"Foksterier", filename: "obraz10.jpg", category:2, downloads: 22},
            {id: 10, alt:"Szczeniak", filename: "obraz11.jpg", category:2, downloads: 12},
            {id: 11, alt:"Garbus", filename: "obraz12.jpg", category:3, downloads: 321}]
    )

    const naStrone = dane.map((e) =><>
        {(e.category == 1 && kwiaty) &&
        <div key={e.id} className="col-4">
            <div key={e.id} >
                <img src={e.filename} alt={e.filename} className="card-img-top"/>
                <h4>Liczba pobrań: {e.downloads}</h4>
                <button className="btn btn-success" onClick={() => {
                let kopia = [...dane]
                kopia[e.id].downloads++
                setDane(kopia)
                }
                }>Pobierz</button>
            </div>
        </div>}

        {(e.category == 2 && zwierzeta) &&
            <div key={e.id} className="col-md-4">
                <div key={e.id}>
                    <img src={e.filename} alt={e.filename} className="card-img-top"/>
                    <h4>Liczba pobrań: {e.downloads}</h4>
                    <button className="btn btn-success" onClick={() => {
                        let kopia = [...dane]
                        kopia[e.id].downloads++
                        setDane(kopia)
                    }
                    }>Pobierz</button>
                </div>
            </div>}

        {(e.category == 3 && samochody) &&
            <div key={e.id} className="col-md-4">
                <div key={e.id}>
                    <img src={e.filename} alt={e.filename} className="card-img-top"/>
                    <h4>Liczba pobrań: {e.downloads}</h4>
                    <button className="btn btn-success" onClick={() => {
                        let kopia = [...dane]
                        kopia[e.id].downloads++
                        setDane(kopia)
                    }
                    }>Pobierz</button>
                </div>
            </div>}
    </>)
  return (
    <>
        <div className="form-check form-switch">
            <h1>Kategorie zdjęć</h1>

            <div className="form-check form-check-inline form-switch">
            <input type="checkbox" role="switch" id="kwiaty" defaultChecked className="form-check-input" onChange={e => setKwiaty(e.target.checked)} />
            <label htmlFor="kwiaty" className="form-check-label">Kwiaty</label>
            </div>

            <div className="form-check form-check-inline form-switch">
            <input type="checkbox" role="switch" id="zwierzeta" defaultChecked className="form-check-input" onChange={e => setZwierzeta(e.target.checked)}/>
            <label htmlFor="zwierzeta" className="form-check-label">Zwierzeta</label>
            </div>

            <div className="form-check form-check-inline form-switch">
            <input type="checkbox" role="switch" id="samochody" defaultChecked className="form-check-input" onChange={e => setSamochody(e.target.checked)}/>
            <label htmlFor="samochody" className="form-check-label">Samochody</label>
            </div>

            <main className="container mt-4">
                <div className="row">
                    {naStrone}
                </div>
            </main>

        </div>
    </>
  )
}

export default App
