import React, {useState} from 'react';
/**
 * COMPONENTE: AgendarCita
 * Formulario para capturar los datos de la cita y enviarlos al backend.
 */
function AgendarCita({volver}) {
    //Aqui definimos el estado(usamos formdata)
    const [formData, setFormData] = useState({
        cliente: '',
        servicio: '',
        fecha: ''
    });

// Maneja los cambios en los inputs del formulario
const handleChange = (e) => {
    setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    //Simula el envío de datos
    const enviarCita = (e) => {
        e.preventDefault();
        console.log("Datos enviados:", formData);
        alert("Cita registrada con éxito");
        volver(); //Regresa al menú después de "enviar"
    };
    
     return (
        <div style={{ color: 'white', padding: '20px' }}>
            <h2>Registrar Nueva Cita</h2>
            <form onSubmit={enviarCita} style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: '300px', margin: '0 auto' }}>
                <input name="cliente" placeholder="Nombre del Cliente" onChange={handleChange} required />
                <select name="servicio" onChange={handleChange} required>
                    <option value="">Seleccione un servicio</option>
                    <option value="Corte Barba">Corte de Barba</option>
                    <option value="Corte Cabello">Corte de Cabello</option>
                </select>
                <input type="date" name="fecha" onChange={handleChange} required />
                
                <button type="submit" style={{ backgroundColor: '#27ae60', color: 'white', border: 'none', padding: '10px', cursor: 'pointer' }}>
                    Confirmar Cita
                </button>
                <button type="button" onClick={volver} style={{ background: 'none', color: 'white', border: '1px solid white', padding: '5px', marginTop: '10px' }}>
                    Cancelar
                </button>
            </form>
        </div>
    );
}

export default AgendarCita;

