import React, { useState } from 'react';

function Registro() {
  const [formData, setFormData] = useState({
    nombre: '',
    apellidos: '',
    ci: '',
    telefono: '',
    email: '',
    password: '',
  });

  const [errores, setErrores] = useState({});
  const [mensaje, setMensaje] = useState('');
  const [enviando, setEnviando] = useState(false);

  const validarCampo = (name, value) => {
    switch (name) {
      case 'nombre':
        if (!value.trim()) return 'El nombre es obligatorio.';
        if (value.trim().length < 2) return 'Debe tener al menos 2 caracteres.';
        return '';

      case 'apellidos':
        if (!value.trim()) return 'Los apellidos son obligatorios.';
        if (value.trim().length < 2) return 'Debe tener al menos 2 caracteres.';
        return '';

      case 'ci':
        if (!value.trim()) return 'El CI es obligatorio.';
        if (!/^\d+$/.test(value)) return 'El CI solo debe contener números.';
        if (value.length < 5) return 'El CI es demasiado corto.';
        return '';

      case 'telefono':
        if (!value.trim()) return 'El teléfono es obligatorio.';
        if (!/^\d+$/.test(value)) return 'El teléfono solo debe contener números.';
        if (value.length < 7) return 'El teléfono es demasiado corto.';
        return '';

      case 'email':
        if (!value.trim()) return 'El correo es obligatorio.';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
          return 'Ingresa un correo válido.';
        }
        return '';

      case 'password':
        if (!value.trim()) return 'La contraseña es obligatoria.';
        if (value.length < 6) return 'Debe tener al menos 6 caracteres.';
        if (!/(?=.*[A-Z])/.test(value)) {
          return 'Debe tener al menos una mayúscula.';
        }
        if (!/(?=.*\d)/.test(value)) {
          return 'Debe tener al menos un número.';
        }
        return '';

      default:
        return '';
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });

    setErrores({
      ...errores,
      [name]: validarCampo(name, value),
    });
  };

  const validarFormulario = () => {
    const nuevosErrores = {};

    Object.keys(formData).forEach((campo) => {
      nuevosErrores[campo] = validarCampo(campo, formData[campo]);
    });

    setErrores(nuevosErrores);

    return !Object.values(nuevosErrores).some((error) => error !== '');
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  if (!validarFormulario()) {
    setMensaje('Corrige los campos marcados.');
    return;
  }

  setEnviando(true);
  setMensaje('');

  const data = {
    access_key: '7c70bb6c-d60f-438f-b04b-c9bfe93bc984',
    subject: 'Nuevo registro',
    from_name: 'Formulario de Registro',
    nombre: formData.nombre,
    apellidos: formData.apellidos,
    ci: formData.ci,
    telefono: formData.telefono,
    email: formData.email
  };

  try {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();
    console.log(result);

    if (response.ok && result.success) {
      setMensaje('Registro enviado correctamente.');
      setFormData({
        nombre: '',
        apellidos: '',
        ci: '',
        telefono: '',
        email: '',
        password: '',
      });
      setErrores({});
    } else {
      setMensaje(result.message || 'No se pudo enviar el formulario.');
    }
  } catch (error) {
    console.error(error);
    setMensaje('Ocurrió un error al enviar el formulario.');
  } finally {
    setEnviando(false);
  }
};

  return (
    <div className="registro-page">
      <div className="registro-box">
        <h2>Registro</h2>
        <p>Completa tus datos para registrarte.</p>

        <form className="registro-form" onSubmit={handleSubmit}>
          <div className="registro-grid">
            <div className="form-group">
              <label>Nombre</label>
              <input
                type="text"
                name="nombre"
                value={formData.nombre}
                onChange={handleChange}
                className={errores.nombre ? 'input-error' : ''}
              />
              {errores.nombre && <span className="error-text">{errores.nombre}</span>}
            </div>

            <div className="form-group">
              <label>Apellidos</label>
              <input
                type="text"
                name="apellidos"
                value={formData.apellidos}
                onChange={handleChange}
                className={errores.apellidos ? 'input-error' : ''}
              />
              {errores.apellidos && <span className="error-text">{errores.apellidos}</span>}
            </div>

            <div className="form-group">
              <label>CI</label>
              <input
                type="text"
                name="ci"
                value={formData.ci}
                onChange={handleChange}
                className={errores.ci ? 'input-error' : ''}
              />
              {errores.ci && <span className="error-text">{errores.ci}</span>}
            </div>

            <div className="form-group">
              <label>Número de teléfono</label>
              <input
                type="tel"
                name="telefono"
                value={formData.telefono}
                onChange={handleChange}
                className={errores.telefono ? 'input-error' : ''}
              />
              {errores.telefono && <span className="error-text">{errores.telefono}</span>}
            </div>

            <div className="form-group full-width">
              <label>Correo electrónico</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={errores.email ? 'input-error' : ''}
              />
              {errores.email && <span className="error-text">{errores.email}</span>}
            </div>

            <div className="form-group full-width">
              <label>Contraseña</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Mínimo una mayúscula y un número"
                className={errores.password ? 'input-error' : ''}
              />
              {errores.password && <span className="error-text">{errores.password}</span>}
            </div>
          </div>

          <button type="submit" className="registro-btn" disabled={enviando}>
            {enviando ? 'Enviando...' : 'Registrarme'}
          </button>

          {mensaje && <p className="registro-msg">{mensaje}</p>}
        </form>
      </div>
    </div>
  );
}

export default Registro;