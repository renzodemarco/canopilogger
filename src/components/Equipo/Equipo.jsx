import React from 'react'
import fondo from '../../assets/duraznos-abajo.png'
import IntEquipo from '../EnumEquipo/EnumEquipo'
import fotoRegina from '../../assets/FotoRegina.png'
import './Equipo.css'

function Equipo() {
  return (
    <div className="container-equipo">
        <div className="container-texto-equipo">
            <h2>Quiénes somos</h2>
            <p>Nos comprometemos a ofrecer servicios de la más alta calidad, respaldados por un equipo altamente calificado que integra parte del Ecosistema Agtech.</p>
        </div>
        <div className='container-integrantes-equipo'>
        <IntEquipo 
            img={fotoRegina} 
            name="Regina Aguilera" 
            job="Master en Agrometeorología"/>
        </div>
        <img className="imagen-deco-equipo"src={fondo} alt="Imagen quienes somos"/>
    </div>
  )
}

export default Equipo
