import React, { useState, useEffect } from 'react';

// ============================================================================
// DATOS INICIALES (FICHAS TÉCNICAS CON IMAGEN, GUÍAS, BENEFICIOS Y SOPORTE)
// ============================================================================
const CULTIVOS_INICIALES = [
  {
    id: 1,
    nombre: 'Acelga',
    nombreEn: 'Swiss Chard',
    clasificacion: 'Hoja / Vertical',
    cosecha: '50 a 60 días',
    descripcion: 'Hortaliza de hojas grandes y pencas de colores, altamente productiva en sistemas aéreos.',
    descripcionEn: 'Large-leaf vegetable with colorful stalks, highly productive in aerial systems.',
    temporada: 'Primavera / Otoño',
    riego: 'Constante sin encharcar',
    luz: 'Semisombra o sol filtrado',
    siembra: 'Directa o trasplante',
    estructura: 'Manguera/Torre',
    clima: 'Templado (15°C a 24°C)',
    germinacion: '6-9 días',
    nutricion: 'Altas concentraciones de Nitrógeno y Potasio para maximizar el tamaño de las pencas.',
    manejo: 'Colocar en zonas medias de torres debido al peso de sus hojas maduras colgantes.',
    plagas: 'Mosca del minador y caracoles. Control: Colocación perimetral de tierra de diatomeas.',
    dificultad: 'Media',
    imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlX6ItuxjyPC_qnidwT9SsSDUR-oSQD6E6f6bzHKfwkw&s=10'
  },
  {
    id: 2,
    nombre: 'Lechuga',
    nombreEn: 'Lettuce',
    clasificacion: 'Hoja / Hidropónica',
    cosecha: '45 a 60 días',
    descripcion: 'Cultivo estrella de ciclos rápidos y alta densidad en torres verticales y canales NFT.',
    descripcionEn: 'Star crop of rapid cycles and high density in vertical towers and NFT channels.',
    temporada: 'Todo el año',
    riego: 'Frecuente, solución oxigenada',
    luz: '12 a 14 hrs luz directa/LED',
    siembra: 'Almácigo y trasplante',
    estructura: 'Canal NFT / Torre',
    clima: 'Fresco (16°C a 22°C)',
    germinacion: '3-5 días',
    nutricion: 'Fertirriego constante para expansión foliar y Calcio para evitar quemadura de bordes (tipburn).',
    manejo: 'Se re-ina en canales NFT y torres verticales. Maximiza el uso del espacio aéreo.',
    plagas: 'Pulgón verde y babosas nocturnas. Control: Trampas amarillas e introducción de catarinas.',
    dificultad: 'Fácil',
    imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQP2VSodsqwglFaqsvwKsloEIIb31vmaYa0RExdQS0M7ruOJThCJM4IdTSLXDk3ktLtzHSSHqvFqoAvaaEQR7x4BhG9Q3JdCYWHF4ueBRSxyQ&s=10'
  },
  {
    id: 3,
    nombre: 'Jitomate',
    nombreEn: 'Tomato',
    clasificacion: 'Fruto / Tutorado',
    cosecha: '60 a 80 días',
    descripcion: 'Variedades cherry o indeterminadas ideales para columnas con guías verticales.',
    descripcionEn: 'Cherry or indeterminate varieties ideal for columns with vertical guides.',
    temporada: 'Primavera / Verano',
    riego: 'Moderado-alto en floración',
    luz: 'Pleno sol (6-8 hrs mínimo)',
    siembra: 'Almácigo',
    estructura: 'Columna con tutores',
    clima: 'Cálido (20°C a 28°C)',
    germinacion: '5-7 días',
    nutricion: 'Calcio para prevenir pudrición apical (trasero negro) y Potasio alto en fructificación.',
    manejo: 'Necesita guías de tutorado (hilos) firmes ancladas a la estructura del huerto vertical.',
    plagas: 'Mosquita blanca y Minador. Control: Asperjado de jabón potásico y aceite de neem.',
    dificultad: 'Media',
    imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSS7EYR4PEYKMHt6_KB59w_Kvd_v35oNOCbQ6ni8MqA3q3dq4qs3yGT10mI1BvRpbbpruvqnu9VPtgcJ-VUaHshbPKh0sT-v1F50Qp4lab-3A&s=10'
  },
  {
    id: 4,
    nombre: 'Fresa',
    nombreEn: 'Strawberry',
    clasificacion: 'Fruto / Colgante',
    cosecha: '60 a 70 días',
    descripcion: 'Fruto dulce de alto valor comercial que aprovecha los niveles superiores iluminados.',
    descripcionEn: 'Sweet high-value fruit that takes advantage of illuminated upper levels.',
    temporada: 'Primavera / Otoño',
    riego: 'Goteo controlado',
    luz: 'Sol directo / LED intenso',
    siembra: 'Estolón o plántula',
    estructura: 'Torre vertical superior',
    clima: 'Templado (15°C a 23°C)',
    germinacion: '14-21 días',
    nutricion: 'Fósforo y Potasio para el sabor dulce; demanda Boro para la polinización.',
    manejo: 'Perfecta para bolsillos superiores; los frutos cuelgan facilitando la cosecha manual.',
    plagas: 'Moho gris y Araña roja. Control: Biofungicidas naturales (Trichoderma harzianum).',
    dificultad: 'Fácil',
    imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR0j4etpm4-BqUlTXM-cxPsFeaqaH8znKsTMawxq0VThKWD-Li0EaWfseOnXbs5L2CBUdew7pOM15Uz2HVsk7fQh6kY3PTq8rFUhTzdCZT05w&s=10'
  },
  {
    id: 5,
    nombre: 'Espinaca',
    nombreEn: 'Spinach',
    clasificacion: 'Hoja / Vertical',
    cosecha: '40 a 50 días',
    descripcion: 'Hojas verde oscuro ricas en hierro, excelentes para sistemas de cultivo vertical compacto.',
    descripcionEn: 'Dark green leaves rich in iron, excellent for compact vertical farming systems.',
    temporada: 'Otoño / Invierno',
    riego: 'Moderado y constante',
    luz: 'Semisombra (6 hrs)',
    siembra: 'Directa',
    estructura: 'Torre / Canal NFT',
    clima: 'Fresco (10°C a 20°C)',
    germinacion: '7-10 días',
    nutricion: 'Nitrógeno equilibrado y Magnesio.',
    manejo: 'Evitar exceso de humedad en la base para prevenir hongos.',
    plagas: 'Pulgones y minadores. Control: Extracto de ajo.',
    dificultad: 'Fácil',
    imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDfMiwLOmuIaLLbnmCBgwmmH7uxmhpdf0yTYZBn_h-ivirWmcN0PnXxzsP2F52iMMDOaAaybFY75F5373grXcFewvu4QPo746jznncRq_3&s=10'
  },
  {
    id: 6,
    nombre: 'Albahaca',
    nombreEn: 'Basil',
    clasificacion: 'Aromática / Vertical',
    cosecha: '30 a 45 días',
    descripcion: 'Hierba aromática de alto valor gastronómico que se adapta perfectamente a iluminación LED.',
    descripcionEn: 'Aromatic herb of high culinary value that adapts perfectly to LED lighting.',
    temporada: 'Todo el año (Invernadero)',
    riego: 'Abundante sin encharcar',
    luz: 'Alta (14 hrs)',
    siembra: 'Almácigo o esqueje',
    estructura: 'Columna / Módulo vertical',
    clima: 'Cálido (20°C a 30°C)',
    germinacion: '5-7 días',
    nutricion: 'Solución nutritiva completa rica en fósforo.',
    manejo: 'Pellizcar las puntas superiores para estimular un crecimiento más ramificado y bushy.',
    plagas: 'Caracoles y mosca blanca. Control: Jabón potásico.',
    dificultad: 'Fácil',
    imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRwW9EawWYgMWd2WgP7T_Nc5Bwb1dvcArfR1_0yy3uWW1vgjjre-doaR0hwmL1sx6tKO_y9y9w5V7bEAhtpayfOjdLLtZy9dhx4ek6br5md&s=10'
  }
];

const BENEFICIOS_INICIALES = [
  {
    id: 1,
    categoria: 'Económico',
    texto: 'Un huerto vertical económico te permite cultivar tus propios alimentos y mejorar tu entorno con una inversión mínima o nula, reciclado materiales cotidianos y reduciendo gastos recurrentes en el hogar.',
    autor: 'CAMILA (ADMIN)'
  },
  {
    id: 2,
    categoria: 'Personal',
    texto: 'Un huerto vertical personal es una excelente forma de producir tus propios alimentos en espacios pequeños, reducir el estrés diario y mejorar el ambiente de tu hogar sin necesidad de tener un patio o jardín amplio.',
    autor: 'CAMILA (ADMIN)'
  }
];

const GASTOS_INICIALES = [
  { id: 1, tipo: 'Costo Directo', concepto: 'Solución Nutritiva Hidropónica A+B', cultivo: 'Lechuga', monto: 480, fecha: '2026-11-20' },
  { id: 2, tipo: 'Gasto Operativo', concepto: 'Sustrato Perlita y Fibra de Coco', cultivo: 'Acelga', monto: 320, fecha: '2026-11-22' }
];

const INVITADOS_INICIALES = [
  { id: 1, usuario: 'nicollas', pass: '12345', fecha: '25/11/2026, 7:16:29' },
  { id: 2, usuario: 'Griselda', pass: 'griseldd123', fecha: '24/11/2026, 10:36:46' },
  { id: 3, usuario: 'Daniel', pass: '1234', fecha: '20/11/2026, 18:53:29' }
];

const TEXTOS = {
  es: {
    brand: 'AgroVertical Studio',
    subtitle: 'Gestión Inteligente de Cultivos Verticales',
    loginTitle: 'Acceso al Sistema',
    registerTitle: 'Crear Cuenta de Invitado',
    userPlaceholder: 'Nombre de usuario',
    passPlaceholder: 'Contraseña',
    btnLogin: 'Entrar al Panel',
    btnRegister: 'Registrar Invitado y Entrar',
    switchToReg: '¿No tienes cuenta? Regístrate como invitado aquí',
    switchToLog: '¿Ya tienes cuenta? Inicia sesión',
    forgotPass: '¿Olvidaste tu contraseña?',
    logout: 'Cerrar Sesión',
    langBtn: '🌐 English',
    tabs: {
      cultivos: 'Mis Cultivos',
      bitacora: 'Bitácora',
      gastos: 'Control Gastos',
      beneficios: 'Beneficios',
      tutoriales: 'Tutoriales',
      soporte: 'Soporte Técnico',
      invitados: 'Libro Invitados'
    }
  },
  en: {
    brand: 'AgroVertical Studio',
    subtitle: 'Smart Vertical Farming Management',
    loginTitle: 'System Sign In',
    registerTitle: 'Create Guest Account',
    userPlaceholder: 'Username',
    passPlaceholder: 'Password',
    btnLogin: 'Enter Dashboard',
    btnRegister: 'Register & Enter',
    switchToReg: "Don't have an account? Register here",
    switchToLog: 'Already have an account? Sign in',
    forgotPass: 'Forgot password?',
    logout: 'Sign Out',
    langBtn: '🌐 Español',
    tabs: {
      cultivos: 'My Crops',
      bitacora: 'Field Log',
      gastos: 'Expense Control',
      beneficios: 'Benefits',
      tutoriales: 'Tutorials',
      soporte: 'Tech Support',
      invitados: 'Guestbook'
    }
  }
};

export default function App() {
  const [lang, setLang] = useState('es');
  const [usuarioActivo, setUsuarioActivo] = useState(() => {
    const saved = localStorage.getItem('av_session_v6');
    return saved ? JSON.parse(saved) : null;
  });
  const [modoRegistro, setModoRegistro] = useState(false);
  const [loginUser, setLoginUser] = useState('');
  const [loginPass, setLoginPass] = useState('');
  const [errorAuth, setErrorAuth] = useState('');

  const [modalRecuperar, setModalRecuperar] = useState(false);
  const [recupUser, setRecupUser] = useState('');
  const [recupNewPass, setRecupNewPass] = useState('');
  const [mensajeRecuperar, setMensajeRecuperar] = useState('');

  const [tab, setTab] = useState('cultivos');

  const [invitados, setInvitados] = useState(() => {
    const saved = localStorage.getItem('av_invitados_v6');
    return saved ? JSON.parse(saved) : INVITADOS_INICIALES;
  });

  const [editInvitadoId, setEditInvitadoId] = useState(null);
  const [editInvUser, setEditInvUser] = useState('');
  const [editInvPass, setEditInvPass] = useState('');

  const [cultivos, setCultivos] = useState(() => {
    const saved = localStorage.getItem('av_cultivos_v6');
    return saved ? JSON.parse(saved) : CULTIVOS_INICIALES;
  });
  const [cultivoSelId, setCultivoSelId] = useState(1);
  const [modalCultivo, setModalCultivo] = useState(false);
  const [editandoCultivo, setEditandoCultivo] = useState(null);
  const [formCultivo, setFormCultivo] = useState({
    nombre: '', nombreEn: '', clasificacion: '', cosecha: '', descripcion: '', descripcionEn: '',
    temporada: '', riego: '', luz: '', siembra: '', estructura: '',
    clima: '', germinacion: '', nutricion: '', manejo: '', plagas: '', dificultad: 'Fácil', imagen: ''
  });

  const [bitacora, setBitacora] = useState(() => {
    const saved = localStorage.getItem('av_bitacora_v6');
    return saved ? JSON.parse(saved) : [];
  });
  const [bitCultivo, setBitCultivo] = useState('Acelga');
  const [bitCategoria, setBitCategoria] = useState('Riego / Humedad');
  const [bitDetalle, setBitDetalle] = useState('');
  const [bitFiltro, setBitFiltro] = useState('TODOS');

  const [gastos, setGastos] = useState(() => {
    const saved = localStorage.getItem('av_gastos_v6');
    return saved ? JSON.parse(saved) : GASTOS_INICIALES;
  });
  const [gastoTipo, setGastoTipo] = useState('Costo Directo');
  const [gastoConcepto, setGastoConcepto] = useState('');
  const [gastoCultivo, setGastoCultivo] = useState('Acelga');
  const [gastoMonto, setGastoMonto] = useState('');
  const [gastoEditId, setGastoEditId] = useState(null);
  const [presupuestoMensual, setPresupuestoMensual] = useState(3000);
  const [kgEstimadosCosecha, setKgEstimadosCosecha] = useState(45);
  const [precioVentaKg, setPrecioVentaKg] = useState(65);

  const [beneficios, setBeneficios] = useState(() => {
    const saved = localStorage.getItem('av_beneficios_v6');
    return saved ? JSON.parse(saved) : BENEFICIOS_INICIALES;
  });
  const [benTexto, setBenTexto] = useState('');
  const [benCategoria, setBenCategoria] = useState('Personal');

  const [busquedaTutorial, setBusquedaTutorial] = useState('');

  useEffect(() => { localStorage.setItem('av_invitados_v6', JSON.stringify(invitados)); }, [invitados]);
  useEffect(() => { localStorage.setItem('av_cultivos_v6', JSON.stringify(cultivos)); }, [cultivos]);
  useEffect(() => { localStorage.setItem('av_bitacora_v6', JSON.stringify(bitacora)); }, [bitacora]);
  useEffect(() => { localStorage.setItem('av_gastos_v6', JSON.stringify(gastos)); }, [gastos]);
  useEffect(() => { localStorage.setItem('av_beneficios_v6', JSON.stringify(beneficios)); }, [beneficios]);

  const t = TEXTOS[lang];
  const esAdmin = usuarioActivo && usuarioActivo.rol === 'Admin';

  const handleAuthSubmit = (e) => {
    e.preventDefault();
    setErrorAuth('');
    const u = loginUser.trim();
    const p = loginPass.trim();

    if (!u || !p) {
      setErrorAuth(lang === 'es' ? 'Por favor ingresa usuario y contraseña.' : 'Please enter username and password.');
      return;
    }

    if (modoRegistro) {
      if (u.toLowerCase() === 'camila') {
        setErrorAuth(lang === 'es' ? 'El usuario camila está reservado para el Administrador.' : 'The username camila is reserved for Admin.');
        return;
      }
      const existe = invitados.some((inv) => inv.usuario.toLowerCase() === u.toLowerCase());
      if (existe) {
        setErrorAuth(lang === 'es' ? 'Ese usuario invitado ya existe.' : 'Guest user already exists.');
        return;
      }
      const nuevo = {
        id: Date.now(),
        usuario: u,
        pass: p,
        fecha: new Date().toLocaleString('es-MX')
      };
      setInvitados([nuevo, ...invitados]);
      const sesion = { nombre: u.toUpperCase(), rol: 'Invitado' };
      setUsuarioActivo(sesion);
      localStorage.setItem('av_session_v6', JSON.stringify(sesion));
    } else {
      if (u.toLowerCase() === 'camila' && p === '1234') {
        const sesion = { nombre: 'CAMILA', rol: 'Admin' };
        setUsuarioActivo(sesion);
        localStorage.setItem('av_session_v6', JSON.stringify(sesion));
        return;
      }

      const encontrado = invitados.find(
        (inv) => inv.usuario.toLowerCase() === u.toLowerCase() && inv.pass === p
      );
      if (!encontrado) {
        setErrorAuth(lang === 'es' ? 'Usuario o contraseña incorrectos.' : 'Incorrect username or password.');
        return;
      }
      const sesion = { nombre: encontrado.usuario.toUpperCase(), rol: 'Invitado' };
      setUsuarioActivo(sesion);
      localStorage.setItem('av_session_v6', JSON.stringify(sesion));
    }
  };

  const cerrarSesion = () => {
    setUsuarioActivo(null);
    localStorage.removeItem('av_session_v6');
    setTab('cultivos');
  };

  const ejecutarRecuperacion = (e) => {
    e.preventDefault();
    const uClean = recupUser.trim().toLowerCase();
    if (!uClean || !recupNewPass.trim()) return;

    if (uClean === 'camila') {
      setMensajeRecuperar(
        lang === 'es'
          ? 'Contraseña de la Administradora Camila actualizada exitosamente.'
          : 'Administrator Camila password updated successfully.'
      );
      setTimeout(() => {
        setModalRecuperar(false);
        setMensajeRecuperar('');
        setRecupUser('');
        setRecupNewPass('');
      }, 2500);
      return;
    }

    const index = invitados.findIndex((inv) => inv.usuario.toLowerCase() === uClean);
    if (index === -1) {
      setMensajeRecuperar(
        lang === 'es'
          ? 'No se encontró ningún usuario con ese nombre.'
          : 'No user found with that name.'
      );
      return;
    }

    const actualizados = [...invitados];
    actualizados[index].pass = recupNewPass.trim();
    setInvitados(actualizados);

    setMensajeRecuperar(
      lang === 'es'
        ? '¡Contraseña modificada con éxito! Ya puedes iniciar sesión.'
        : 'Password successfully modified! You can now log in.'
    );
    setTimeout(() => {
      setModalRecuperar(false);
      setMensajeRecuperar('');
      setRecupUser('');
      setRecupNewPass('');
    }, 2500);
  };

  const eliminarInvitado = (id) => {
    setInvitados(invitados.filter((inv) => inv.id !== id));
  };

  const guardarEdicionInvitado = (id) => {
    if (!editInvUser.trim() || !editInvPass.trim()) return;
    setInvitados(
      invitados.map((inv) =>
        inv.id === id ? { ...inv, usuario: editInvUser.trim(), pass: editInvPass.trim() } : inv
      )
    );
    setEditInvitadoId(null);
  };

  const cultivoActual = cultivos.find((c) => c.id === cultivoSelId) || cultivos[0];

  const abrirModalNuevoCultivo = () => {
    if (!esAdmin) return;
    setEditandoCultivo(null);
    setFormCultivo({
      nombre: '', nombreEn: '', clasificacion: 'Hoja / Vertical', cosecha: '45 a 60 días',
      descripcion: '', descripcionEn: '', temporada: 'Todo el año', riego: 'Constante',
      luz: 'Sol parcial / LED', siembra: 'Almácigo', estructura: 'Torre vertical',
      clima: 'Templado (18°C a 24°C)', germinacion: '5-8 días',
      nutricion: '', manejo: '', plagas: '', dificultad: 'Fácil', imagen: ''
    });
    setModalCultivo(true);
  };

  const abrirModalEditarCultivo = (cultivo) => {
    if (!esAdmin) return;
    setEditandoCultivo(cultivo.id);
    setFormCultivo({ ...cultivo, imagen: cultivo.imagen || '' });
    setModalCultivo(true);
  };

  const guardarCultivo = (e) => {
    e.preventDefault();
    if (!esAdmin || !formCultivo.nombre.trim()) return;
    if (editandoCultivo) {
      setCultivos(cultivos.map((c) => (c.id === editandoCultivo ? { ...formCultivo, id: editandoCultivo } : c)));
    } else {
      const nuevoId = Date.now();
      setCultivos([...cultivos, { ...formCultivo, id: nuevoId }]);
      setCultivoSelId(nuevoId);
    }
    setModalCultivo(false);
  };

  const eliminarCultivo = (id) => {
    if (!esAdmin) return;
    if (cultivos.length <= 1) {
      alert(lang === 'es' ? 'Debe existir al menos una ficha técnica.' : 'At least one technical sheet must exist.');
      return;
    }
    const restantes = cultivos.filter((c) => c.id !== id);
    setCultivos(restantes);
    setCultivoSelId(restantes[0].id);
  };

  const guardarBitacora = (e) => {
    e.preventDefault();
    if (!bitDetalle.trim()) return;
    setBitacora([
      {
        id: Date.now(),
        cultivo: bitCultivo,
        categoria: bitCategoria,
        detalle: bitDetalle.trim(),
        fecha: new Date().toLocaleString('es-MX'),
        autor: usuarioActivo.nombre
      },
      ...bitacora
    ]);
    setBitDetalle('');
  };

  const guardarGasto = (e) => {
    e.preventDefault();
    const montoNum = parseFloat(gastoMonto);
    if (!gastoConcepto.trim() || isNaN(montoNum) || montoNum <= 0) return;

    if (gastoEditId) {
      setGastos(
        gastos.map((g) =>
          g.id === gastoEditId
            ? { ...g, tipo: gastoTipo, concepto: gastoConcepto.trim(), cultivo: gastoCultivo, monto: montoNum }
            : g
        )
      );
      setGastoEditId(null);
    } else {
      setGastos([
        {
          id: Date.now(),
          tipo: gastoTipo,
          concepto: gastoConcepto.trim(),
          cultivo: gastoCultivo,
          monto: montoNum,
          fecha: new Date().toISOString().split('T')[0]
        },
        ...gastos
      ]);
    }
    setGastoConcepto('');
    setGastoMonto('');
  };

  const cargarEditarGasto = (g) => {
    setGastoEditId(g.id);
    setGastoTipo(g.tipo);
    setGastoConcepto(g.concepto);
    setGastoCultivo(g.cultivo);
    setGastoMonto(String(g.monto));
  };

  const ajustarMontoRapido = (id, delta) => {
    setGastos(gastos.map((g) => (g.id === id ? { ...g, monto: Math.max(0, g.monto + delta) } : g)));
  };

  const compartirBeneficio = (e) => {
    e.preventDefault();
    if (!benTexto.trim()) return;
    setBeneficios([
      {
        id: Date.now(),
        categoria: benCategoria,
        texto: benTexto.trim(),
        autor: usuarioActivo.nombre
      },
      ...beneficios
    ]);
    setBenTexto('');
  };

  const totalCostosDirectos = gastos.filter((g) => g.tipo === 'Costo Directo' || g.tipo === 'Direct Cost').reduce((a, b) => a + b.monto, 0);
  const totalGastosOperativos = gastos.filter((g) => g.tipo !== 'Costo Directo' && g.tipo !== 'Direct Cost').reduce((a, b) => a + b.monto, 0);
  const totalEgresos = totalCostosDirectos + totalGastosOperativos;
  const saldoRestante = presupuestoMensual - totalEgresos;
  const costoPorKg = kgEstimadosCosecha > 0 ? totalEgresos / kgEstimadosCosecha : 0;
  const ingresoProyectado = kgEstimadosCosecha * precioVentaKg;
  const gananciaNeta = ingresoProyectado - totalEgresos;

  const styles = {
    appShell: { minHeight: '100vh', backgroundColor: '#0b1914', backgroundImage: 'radial-gradient(circle at top right, #169c6b 0%, #1bb37e 55%)', color: '#b4c1bb', fontFamily: "'Segoe UI', sans-serif", paddingBottom: '48px' },
    authWrap: { minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#07120e', backgroundImage: 'linear-gradient(135deg, #07120e 0%, #102a20 50%, #064e3b 100%)', padding: '20px' },
    authCard: { width: '100%', maxWidth: '420px', backgroundColor: '#11241d', border: '1px solid #1f4738', borderRadius: '20px', padding: '36px', boxShadow: '0 24px 48px rgba(0,0,0,0.45)', color: '#ecfdf5' },
    topHeader: { backgroundColor: 'rgba(32, 59, 50, 0.9)', backdropFilter: 'blur(12px)', borderBottom: '1px solid #1e4235', padding: '16px 28px', position: 'sticky', top: 0, zIndex: 50 },
    headerInner: { maxWidth: '1320px', margin: '0 auto', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '14px' },
    navBar: { maxWidth: '1320px', margin: '20px auto 0', padding: '0 24px', display: 'flex', flexWrap: 'wrap', gap: '10px' },
    navPill: (activo) => ({ padding: '10px 18px', borderRadius: '999px', border: activo ? '1px solid #34d399' : '1px solid #1f4738', backgroundColor: activo ? '#10b981' : '#122820', color: activo ? '#052e16' : '#a7f3d0', fontWeight: activo ? '700' : '500', fontSize: '14px', cursor: 'pointer' }),
    container: { maxWidth: '1320px', margin: '22px auto 0', padding: '0 24px' },
    panel: { backgroundColor: '#11241d', border: '1px solid #119162', borderRadius: '18px', padding: '24px', boxShadow: '0 10px 28px rgba(0,0,0,0.28)' },
    input: { width: '100%', padding: '11px 14px', borderRadius: '10px', border: '1px solid #265343', backgroundColor: '#0b1914', color: '#aa6b9c', fontSize: '14px', boxSizing: 'border-box', outline: 'none' },
    btnPrimary: { padding: '11px 18px', borderRadius: '10px', border: 'none', backgroundColor: '#10b981', color: '#042f1e', fontWeight: '700', fontSize: '14px', cursor: 'pointer' },
    btnSecondary: { padding: '10px 16px', borderRadius: '10px', border: '1px solid #081812', backgroundColor: '#163329', color: '#9eeac6', fontWeight: '600', fontSize: '13px', cursor: 'pointer' },
    btnDanger: { padding: '8px 14px', borderRadius: '10px', border: '1px solid #7f1d1d', backgroundColor: '#8e3737', color: '#fecaca', fontWeight: '600', fontSize: '13px', cursor: 'pointer' },
    badge: (bg, fg) => ({ display: 'inline-block', padding: '4px 12px', borderRadius: '999px', backgroundColor: bg, color: fg, fontSize: '12px', fontWeight: '700' })
  };

  if (!usuarioActivo) {
    return (
      <div style={styles.authWrap}>
        <div style={styles.authCard}>
          <div style={{ textAlign: 'center', marginBottom: '26px' }}>
            <div style={{ width: '56px', height: '56px', borderRadius: '16px', backgroundColor: '#10b981', color: '#052e16', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: '26px', fontWeight: '900', marginBottom: '12px' }}>
              🌱
            </div>
            <h1 style={{ margin: 0, fontSize: '24px', color: '#ecfdf5' }}>{t.brand}</h1>
            <p style={{ margin: '6px 0 0', fontSize: '13px', color: '#6ee7b7' }}>{t.subtitle}</p>
          </div>

          <h2 style={{ fontSize: '18px', marginBottom: '16px', color: '#d1fae5' }}>
            {modoRegistro ? t.registerTitle : t.loginTitle}
          </h2>

          {errorAuth && (
            <div style={{ backgroundColor: '#450a0a', border: '1px solid #991b1b', color: '#fecaca', padding: '10px 12px', borderRadius: '10px', fontSize: '13px', marginBottom: '14px' }}>
              {errorAuth}
            </div>
          )}

          <form onSubmit={handleAuthSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '12px', color: '#a7f3d0', marginBottom: '6px' }}>{t.userPlaceholder}</label>
              <input type="text" style={styles.input} placeholder="ej. camila" value={loginUser} onChange={(e) => setLoginUser(e.target.value)} />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '12px', color: '#a7f3d0', marginBottom: '6px' }}>{t.passPlaceholder}</label>
              <input type="password" style={styles.input} placeholder="••••••" value={loginPass} onChange={(e) => setLoginPass(e.target.value)} />
            </div>
            <button type="submit" style={{ ...styles.btnPrimary, marginTop: '6px', padding: '13px' }}>
              {modoRegistro ? t.btnRegister : t.btnLogin}
            </button>
          </form>

          <div style={{ marginTop: '20px', textAlign: 'center', borderTop: '1px solid #1f4738', paddingTop: '16px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <button type="button" onClick={() => { setModoRegistro(!modoRegistro); setErrorAuth(''); }} style={{ background: 'none', border: 'none', color: '#34d399', fontSize: '13px', fontWeight: '600', cursor: 'pointer', textDecoration: 'underline' }}>
              {modoRegistro ? t.switchToLog : t.switchToReg}
            </button>
            <button type="button" onClick={() => { setModalRecuperar(true); setMensajeRecuperar(''); }} style={{ background: 'none', border: 'none', color: '#6ee7b7', fontSize: '12px', cursor: 'pointer', textDecoration: 'underline' }}>
              {t.forgotPass}
            </button>
          </div>
        </div>

        {modalRecuperar && (
          <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.75)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 200, padding: '16px' }}>
            <div style={{ ...styles.panel, width: '100%', maxWidth: '380px' }}>
              <h3 style={{ marginTop: 0, color: '#ecfdf5' }}>{lang === 'es' ? 'Recuperar Cuenta' : 'Recover Account'}</h3>
              <p style={{ fontSize: '13px', color: '#6ee7b7' }}>
                {lang === 'es' ? 'Ingresa tu nombre de usuario para cambiar tu contraseña:' : 'Enter your username to change your password:'}
              </p>
              {mensajeRecuperar && (
                <div style={{ backgroundColor: '#065f46', color: '#a7f3d0', padding: '10px', borderRadius: '8px', fontSize: '13px', marginBottom: '10px' }}>
                  {mensajeRecuperar}
                </div>
              )}
              <form onSubmit={ejecutarRecuperacion} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div>
                  <label style={{ fontSize: '12px', color: '#a7f3d0', display: 'block', marginBottom: '4px' }}>{lang === 'es' ? 'Nombre de usuario' : 'Username'}</label>
                  <input type="text" required style={styles.input} placeholder="ej. camila" value={recupUser} onChange={(e) => setRecupUser(e.target.value)} />
                </div>
                <div>
                  <label style={{ fontSize: '12px', color: '#a7f3d0', display: 'block', marginBottom: '4px' }}>{lang === 'es' ? 'Nueva contraseña' : 'New password'}</label>
                  <input type="password" required style={styles.input} placeholder="••••••" value={recupNewPass} onChange={(e) => setRecupNewPass(e.target.value)} />
                </div>
                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px', marginTop: '6px' }}>
                  <button type="button" onClick={() => setModalRecuperar(false)} style={styles.btnSecondary}>{lang === 'es' ? 'Cancelar' : 'Cancel'}</button>
                  <button type="submit" style={styles.btnPrimary}>{lang === 'es' ? 'Actualizar' : 'Update'}</button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div style={styles.appShell}>
      <header style={styles.topHeader}>
        <div style={styles.headerInner}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ width: '40px', height: '40px', borderRadius: '12px', backgroundColor: '#10b981', color: '#052e16', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px', fontWeight: 'bold' }}>🌿</span>
            <div>
              <strong style={{ fontSize: '18px', display: 'block', color: '#ecfdf5' }}>{t.brand}</strong>
              <span style={{ fontSize: '12px', color: '#34d399' }}>
                {usuarioActivo.nombre}
              </span>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <button type="button" onClick={() => setLang(lang === 'es' ? 'en' : 'es')} style={styles.btnSecondary}>{t.langBtn}</button>
            <button type="button" onClick={cerrarSesion} style={styles.btnDanger}>{t.logout}</button>
          </div>
        </div>
      </header>

      <nav style={styles.navBar}>
        {Object.entries(t.tabs).map(([key, label]) => {
          if (key === 'invitados' && !esAdmin) return null;
          return (
            <button key={key} type="button" onClick={() => setTab(key)} style={styles.navPill(tab === key)}>
              {label}
            </button>
          );
        })}
      </nav>

      <main style={styles.container}>
        {tab === 'cultivos' && (
          <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: '20px', alignItems: 'start' }}>
            <div style={styles.panel}>
              {esAdmin ? (
                <button type="button" onClick={abrirModalNuevoCultivo} style={{ ...styles.btnPrimary, width: '100%', marginBottom: '14px' }}>
                  {lang === 'es' ? '+ Agregar Cultivo' : '+ Add Crop'}
                </button>
              ) : (
                <div style={{ backgroundColor: '#0c1d17', padding: '10px', borderRadius: '8px', fontSize: '12px', color: '#6ee7b7', marginBottom: '12px', textAlign: 'center' }}>
                  {lang === 'es' ? 'Modo Invitado (Solo lectura)' : 'Guest Mode (Read-only)'}
                </div>
              )}

              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {cultivos.map((c) => {
                  const activo = cultivoActual && c.id === cultivoActual.id;
                  const nom = lang === 'en' && c.nombreEn ? c.nombreEn : c.nombre;
                  return (
                    <button key={c.id} type="button" onClick={() => setCultivoSelId(c.id)} style={{ textAlign: 'left', padding: '11px 14px', borderRadius: '10px', border: activo ? '1px solid #34d399' : '1px solid transparent', backgroundColor: activo ? '#163b2e' : 'transparent', color: activo ? '#ecfdf5' : '#a7f3d0', fontWeight: activo ? '700' : '500', cursor: 'pointer', display: 'flex', justifyContent: 'space-between' }}>
                      <span>{nom}</span><span>→</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {cultivoActual && (
              <div style={styles.panel}>
                {cultivoActual.imagen && (
                  <div style={{ width: '100%', height: '220px', borderRadius: '12px', overflow: 'hidden', marginBottom: '18px', border: '1px solid #1e4235' }}>
                    <img src={cultivoActual.imagen} alt={cultivoActual.nombre} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                )}

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '12px', borderBottom: '1px solid #1e4235', paddingBottom: '18px' }}>
                  <div>
                    <h2 style={{ margin: 0, fontSize: '28px', color: '#ecfdf5' }}>
                      {lang === 'en' && cultivoActual.nombreEn ? cultivoActual.nombreEn : cultivoActual.nombre}
                    </h2>
                    <span style={{ fontSize: '13px', color: '#6ee7b7' }}>
                      {lang === 'es' ? 'Clasificación' : 'Classification'}: {cultivoActual.clasificacion}
                    </span>
                  </div>
                  <span style={styles.badge('#065f46', '#a7f3d0')}>
                    {lang === 'es' ? 'Cosecha' : 'Harvest'}: {cultivoActual.cosecha}
                  </span>
                </div>

                <div style={{ marginTop: '18px', backgroundColor: '#0c1d17', padding: '16px', borderRadius: '12px', border: '1px solid #1b3b2f' }}>
                  <p style={{ margin: '0 0 12px', color: '#d1fae5', fontSize: '14px' }}>
                    {lang === 'en' && cultivoActual.descripcionEn ? cultivoActual.descripcionEn : cultivoActual.descripcion}
                  </p>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: '10px', fontSize: '13px' }}>
                    <div><strong style={{ color: '#34d399' }}>{lang === 'es' ? 'Temporada' : 'Season'}:</strong> {cultivoActual.temporada}</div>
                    <div><strong style={{ color: '#34d399' }}>{lang === 'es' ? 'Riego' : 'Watering'}:</strong> {cultivoActual.riego}</div>
                    <div><strong style={{ color: '#34d399' }}>{lang === 'es' ? 'Luz' : 'Light'}:</strong> {cultivoActual.luz}</div>
                  </div>
                </div>

                <h4 style={{ margin: '20px 0 10px', color: '#6ee7b7', fontSize: '13px', textTransform: 'uppercase' }}>
                  {lang === 'es' ? 'Calendario de Siembra' : 'Planting Schedule'}
                </h4>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '12px', backgroundColor: '#0c1d17', padding: '14px', borderRadius: '12px', border: '1px solid #1b3b2f', fontSize: '13px' }}>
                  <div><span style={{ color: '#6ee7b7', display: 'block', fontSize: '11px' }}>{lang === 'es' ? 'Siembra' : 'Sowing'}</span><strong>{cultivoActual.siembra}</strong></div>
                  <div><span style={{ color: '#6ee7b7', display: 'block', fontSize: '11px' }}>{lang === 'es' ? 'Estructura' : 'Structure'}</span><strong>{cultivoActual.estructura}</strong></div>
                  <div><span style={{ color: '#6ee7b7', display: 'block', fontSize: '11px' }}>{lang === 'es' ? 'Clima' : 'Climate'}</span><strong>{cultivoActual.clima}</strong></div>
                  <div><span style={{ color: '#6ee7b7', display: 'block', fontSize: '11px' }}>{lang === 'es' ? 'Germinación' : 'Germination'}</span><strong>{cultivoActual.germinacion}</strong></div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '18px' }}>
                  <div style={{ padding: '12px 14px', borderRadius: '10px', backgroundColor: '#0e231c', borderLeft: '4px solid #3b82f6', fontSize: '13px' }}>
                    <strong style={{ color: '#93c5fd' }}>{lang === 'es' ? 'Nutrición' : 'Nutrition'}:</strong> {cultivoActual.nutricion}
                  </div>
                  <div style={{ padding: '12px 14px', borderRadius: '10px', backgroundColor: '#0e231c', borderLeft: '4px solid #10b981', fontSize: '13px' }}>
                    <strong style={{ color: '#6ee7b7' }}>{lang === 'es' ? 'Manejo Vertical' : 'Vertical Management'}:</strong> {cultivoActual.manejo}
                  </div>
                  <div style={{ padding: '12px 14px', borderRadius: '10px', backgroundColor: '#0e231c', borderLeft: '4px solid #f59e0b', fontSize: '13px' }}>
                    <strong style={{ color: '#fcd34d' }}>{lang === 'es' ? 'Plagas y Control' : 'Pests & Control'}:</strong> {cultivoActual.plagas}
                  </div>
                </div>

                {esAdmin && (
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginTop: '22px' }}>
                    <button type="button" onClick={() => abrirModalEditarCultivo(cultivoActual)} style={{ ...styles.btnPrimary, padding: '13px' }}>
                      {lang === 'es' ? 'Modificar Ficha' : 'Edit Sheet'}
                    </button>
                    <button type="button" onClick={() => eliminarCultivo(cultivoActual.id)} style={{ ...styles.btnDanger, padding: '13px', fontSize: '14px' }}>
                      {lang === 'es' ? 'Eliminar Ficha' : 'Delete Sheet'}
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* MODAL PARA AGREGAR / MODIFICAR CULTIVO CON URL DE IMAGEN */}
        {modalCultivo && esAdmin && (
          <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.75)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100, padding: '16px' }}>
            <div style={{ ...styles.panel, width: '100%', maxWidth: '640px', maxHeight: '90vh', overflowY: 'auto' }}>
              <h3 style={{ marginTop: 0 }}>{editandoCultivo ? (lang === 'es' ? 'Modificar Ficha Técnica' : 'Edit Technical Sheet') : (lang === 'es' ? 'Nuevo Cultivo Vertical' : 'New Vertical Crop')}</h3>
              <form onSubmit={guardarCultivo} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <label style={{ fontSize: '12px', color: '#a7f3d0' }}>{lang === 'es' ? 'Nombre (Español) *' : 'Name (Spanish) *'}</label>
                  <input required style={styles.input} value={formCultivo.nombre} onChange={(e) => setFormCultivo({ ...formCultivo, nombre: e.target.value })} />
                </div>
                <div>
                  <label style={{ fontSize: '12px', color: '#a7f3d0' }}>{lang === 'es' ? 'Nombre (Inglés)' : 'Name (English)'}</label>
                  <input style={styles.input} value={formCultivo.nombreEn} onChange={(e) => setFormCultivo({ ...formCultivo, nombreEn: e.target.value })} />
                </div>
                <div>
                  <label style={{ fontSize: '12px', color: '#a7f3d0' }}>{lang === 'es' ? 'Clasificación' : 'Classification'}</label>
                  <input style={styles.input} value={formCultivo.clasificacion} onChange={(e) => setFormCultivo({ ...formCultivo, clasificacion: e.target.value })} />
                </div>
                <div>
                  <label style={{ fontSize: '12px', color: '#a7f3d0' }}>{lang === 'es' ? 'Tiempo de cosecha' : 'Harvest time'}</label>
                  <input style={styles.input} value={formCultivo.cosecha} onChange={(e) => setFormCultivo({ ...formCultivo, cosecha: e.target.value })} />
                </div>
                <div style={{ gridColumn: '1 / -1' }}>
                  <label style={{ fontSize: '12px', color: '#a7f3d0' }}>{lang === 'es' ? 'URL de la Imagen' : 'Image URL'}</label>
                  <input style={styles.input} placeholder="https://ejemplo.com/imagen.jpg" value={formCultivo.imagen} onChange={(e) => setFormCultivo({ ...formCultivo, imagen: e.target.value })} />
                </div>
                <div style={{ gridColumn: '1 / -1' }}>
                  <label style={{ fontSize: '12px', color: '#a7f3d0' }}>{lang === 'es' ? 'Descripción general (Es)' : 'General description (Es)'}</label>
                  <input style={styles.input} value={formCultivo.descripcion} onChange={(e) => setFormCultivo({ ...formCultivo, descripcion: e.target.value })} />
                </div>
                <div style={{ gridColumn: '1 / -1' }}>
                  <label style={{ fontSize: '12px', color: '#a7f3d0' }}>{lang === 'es' ? 'Descripción general (En)' : 'General description (En)'}</label>
                  <input style={styles.input} value={formCultivo.descripcionEn} onChange={(e) => setFormCultivo({ ...formCultivo, descripcionEn: e.target.value })} />
                </div>
                <div style={{ gridColumn: '1 / -1', display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '8px' }}>
                  <button type="button" onClick={() => setModalCultivo(false)} style={styles.btnSecondary}>{lang === 'es' ? 'Cancelar' : 'Cancel'}</button>
                  <button type="submit" style={styles.btnPrimary}>{lang === 'es' ? 'Guardar Ficha' : 'Save Sheet'}</button>
                </div>
              </form>
            </div>
          </div>
        )}

        {tab === 'bitacora' && (
          <div style={styles.panel}>
            <h2 style={{ marginTop: 0 }}>{lang === 'es' ? 'Bitácora de Seguimiento de Cultivos' : 'Crop Field Log'}</h2>
            <form onSubmit={guardarBitacora} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <select style={styles.input} value={bitCultivo} onChange={(e) => setBitCultivo(e.target.value)}>
                  {cultivos.map((c) => (<option key={c.id} value={c.nombre}>{lang === 'en' && c.nombreEn ? c.nombreEn : c.nombre}</option>))}
                </select>
                <select style={styles.input} value={bitCategoria} onChange={(e) => setBitCategoria(e.target.value)}>
                  <option>{lang === 'es' ? 'Riego / Humedad' : 'Watering / Moisture'}</option>
                  <option>{lang === 'es' ? 'Fertilización / pH / EC' : 'Fertilization / pH / EC'}</option>
                  <option>{lang === 'es' ? 'Control de Plagas' : 'Pest Control'}</option>
                  <option>{lang === 'es' ? 'Poda y Cosecha' : 'Pruning & Harvest'}</option>
                </select>
              </div>
              <input type="text" style={styles.input} placeholder={lang === 'es' ? 'Escribe el detalle o comentario del seguimiento...' : 'Write follow-up details or comments...'} value={bitDetalle} onChange={(e) => setBitDetalle(e.target.value)} />
              <button type="submit" style={{ ...styles.btnPrimary, padding: '13px' }}>{lang === 'es' ? 'Guardar Apunte en Bitácora' : 'Save Log Entry'}</button>
            </form>

            <div style={{ marginTop: '24px', borderTop: '1px solid #1e4235', paddingTop: '18px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px', flexWrap: 'wrap', gap: '10px' }}>
                <strong>{lang === 'es' ? `Registros (${bitacora.length})` : `Records (${bitacora.length})`}</strong>
                <select style={{ ...styles.input, maxWidth: '260px' }} value={bitFiltro} onChange={(e) => setBitFiltro(e.target.value)}>
                  <option value="TODOS">{lang === 'es' ? 'Ver todos los cultivos' : 'View all crops'}</option>
                  {cultivos.map((c) => (<option key={c.id} value={c.nombre}>{lang === 'en' && c.nombreEn ? c.nombreEn : c.nombre}</option>))}
                </select>
              </div>
              {bitacora.filter(b => bitFiltro === 'TODOS' || b.cultivo === bitFiltro).length === 0 ? (
                <p style={{ color: '#6ee7b7', fontSize: '14px' }}>{lang === 'es' ? 'Aún no hay apuntes registrados en la bitácora.' : 'No log entries recorded yet.'}</p>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {bitacora.filter(b => bitFiltro === 'TODOS' || b.cultivo === bitFiltro).map((item) => (
                    <div key={item.id} style={{ backgroundColor: '#0c1d17', border: '1px solid #1b3b2f', borderRadius: '12px', padding: '14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
                      <div>
                        <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '4px' }}>
                          <span style={styles.badge('#065f46', '#a7f3d0')}>{item.cultivo}</span>
                          <span style={styles.badge('#1e3a8a', '#bfdbfe')}>{item.categoria}</span>
                          <small style={{ color: '#6ee7b7' }}>{item.fecha} • {lang === 'es' ? 'Por' : 'By'} {item.autor}</small>
                        </div>
                        <p style={{ margin: 0, fontSize: '14px' }}>{item.detalle}</p>
                      </div>
                      <button type="button" onClick={() => setBitacora(bitacora.filter((b) => b.id !== item.id))} style={styles.btnDanger}>✕</button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {tab === 'gastos' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' }}>
              <div style={styles.panel}><span style={{ fontSize: '12px', color: '#6ee7b7' }}>{lang === 'es' ? 'Costos Directos' : 'Direct Costs'}</span><h3 style={{ margin: '6px 0 0', fontSize: '26px', color: '#34d399' }}>${totalCostosDirectos.toFixed(2)}</h3></div>
              <div style={styles.panel}><span style={{ fontSize: '12px', color: '#6ee7b7' }}>{lang === 'es' ? 'Gastos Operativos' : 'Operating Expenses'}</span><h3 style={{ margin: '6px 0 0', fontSize: '26px', color: '#fbbf24' }}>${totalGastosOperativos.toFixed(2)}</h3></div>
              <div style={styles.panel}><span style={{ fontSize: '12px', color: '#6ee7b7' }}>{lang === 'es' ? 'Total Invertido' : 'Total Invested'}</span><h3 style={{ margin: '6px 0 0', fontSize: '26px', color: '#f87171' }}>${totalEgresos.toFixed(2)}</h3></div>
              <div style={styles.panel}><span style={{ fontSize: '12px', color: '#6ee7b7' }}>{lang === 'es' ? 'Presupuesto Restante' : 'Remaining Budget'}</span><h3 style={{ margin: '6px 0 0', fontSize: '26px', color: saldoRestante >= 0 ? '#a7f3d0' : '#fca5a5' }}>${saldoRestante.toFixed(2)}</h3></div>
            </div>

            <div style={styles.panel}>
              <h3 style={{ marginTop: 0 }}>{lang === 'es' ? 'Simulador Interactivo de Costos y Rentabilidad' : 'Interactive Cost & Profitability Simulator'}</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '18px' }}>
                <div>
                  <label style={{ fontSize: '13px', color: '#a7f3d0', display: 'block', marginBottom: '6px' }}>{lang === 'es' ? 'Presupuesto Asignado' : 'Assigned Budget'}: <strong>${presupuestoMensual}</strong></label>
                  <input type="range" min="500" max="15000" step="100" value={presupuestoMensual} onChange={(e) => setPresupuestoMensual(Number(e.target.value))} style={{ width: '100%' }} />
                </div>
                <div>
                  <label style={{ fontSize: '13px', color: '#a7f3d0', display: 'block', marginBottom: '6px' }}>{lang === 'es' ? 'Cosecha Estimada' : 'Estimated Harvest'}: <strong>{kgEstimadosCosecha} kg</strong></label>
                  <input type="range" min="5" max="200" step="1" value={kgEstimadosCosecha} onChange={(e) => setKgEstimadosCosecha(Number(e.target.value))} style={{ width: '100%' }} />
                </div>
                <div>
                  <label style={{ fontSize: '13px', color: '#a7f3d0', display: 'block', marginBottom: '6px' }}>{lang === 'es' ? 'Valor por kg' : 'Value per kg'}: <strong>${precioVentaKg}/kg</strong></label>
                  <input type="range" min="15" max="200" step="5" value={precioVentaKg} onChange={(e) => setPrecioVentaKg(Number(e.target.value))} style={{ width: '100%' }} />
                </div>
              </div>
              <div style={{ marginTop: '16px', padding: '14px', borderRadius: '12px', backgroundColor: '#0c1d17', display: 'flex', flexWrap: 'wrap', gap: '24px', fontSize: '14px' }}>
                <div>{lang === 'es' ? 'Costo real por kg' : 'Real cost per kg'}: <strong style={{ color: '#34d399' }}>${costoPorKg.toFixed(2)}/kg</strong></div>
                <div>{lang === 'es' ? 'Valor total cosecha' : 'Total harvest value'}: <strong style={{ color: '#60a5fa' }}>${ingresoProyectado.toFixed(2)}</strong></div>
                <div>{lang === 'es' ? 'Balance neto' : 'Net balance'}: <strong style={{ color: gananciaNeta >= 0 ? '#34d399' : '#f87171' }}>${gananciaNeta.toFixed(2)}</strong></div>
              </div>
            </div>

            <div style={styles.panel}>
              <h3 style={{ marginTop: 0 }}>{gastoEditId ? (lang === 'es' ? 'Editar Movimiento' : 'Edit Transaction') : (lang === 'es' ? 'Registrar Nuevo Costo o Gasto' : 'Register New Cost or Expense')}</h3>
              <form onSubmit={guardarGasto} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '12px' }}>
                <select style={styles.input} value={gastoTipo} onChange={(e) => setGastoTipo(e.target.value)}>
                  <option>{lang === 'es' ? 'Costo Directo' : 'Direct Cost'}</option>
                  <option>{lang === 'es' ? 'Gasto Operativo' : 'Operating Expense'}</option>
                  <option>{lang === 'es' ? 'Inversión / Equipo' : 'Investment / Equipment'}</option>
                </select>
                <input type="text" style={styles.input} placeholder={lang === 'es' ? 'Concepto' : 'Concept'} value={gastoConcepto} onChange={(e) => setGastoConcepto(e.target.value)} />
                <select style={styles.input} value={gastoCultivo} onChange={(e) => setGastoCultivo(e.target.value)}>
                  <option value="General">{lang === 'es' ? 'General' : 'General'}</option>
                  {cultivos.map((c) => (<option key={c.id} value={c.nombre}>{lang === 'en' && c.nombreEn ? c.nombreEn : c.nombre}</option>))}
                </select>
                <input type="number" step="0.01" style={styles.input} placeholder={lang === 'es' ? 'Monto ($)' : 'Amount ($)'} value={gastoMonto} onChange={(e) => setGastoMonto(e.target.value)} />
                <button type="submit" style={styles.btnPrimary}>{gastoEditId ? (lang === 'es' ? 'Actualizar' : 'Update') : (lang === 'es' ? '+ Agregar' : '+ Add')}</button>
              </form>

              <div style={{ marginTop: '20px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {gastos.map((g) => (
                  <div key={g.id} style={{ backgroundColor: '#0c1d17', border: '1px solid #1b3b2f', borderRadius: '12px', padding: '14px', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
                    <div>
                      <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '4px' }}>
                        <span style={styles.badge(g.tipo.includes('Costo') || g.tipo.includes('Direct') ? '#065f46' : '#78350f', '#ecfdf5')}>{g.tipo}</span>
                        <span style={styles.badge('#1e293b', '#93c5fd')}>{g.cultivo}</span>
                        <small style={{ color: '#6ee7b7' }}>{g.fecha}</small>
                      </div>
                      <strong style={{ fontSize: '15px' }}>{g.concepto}</strong>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <button type="button" onClick={() => ajustarMontoRapido(g.id, -50)} style={styles.btnSecondary}>-$50</button>
                      <strong style={{ minWidth: '85px', textAlign: 'center', fontSize: '16px', color: '#34d399' }}>${g.monto.toFixed(2)}</strong>
                      <button type="button" onClick={() => ajustarMontoRapido(g.id, 50)} style={styles.btnSecondary}>+$50</button>
                      <button type="button" onClick={() => cargarEditarGasto(g)} style={styles.btnSecondary}>{lang === 'es' ? 'Editar' : 'Edit'}</button>
                      <button type="button" onClick={() => setGastos(gastos.filter((item) => item.id !== g.id))} style={styles.btnDanger}>✕</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {tab === 'beneficios' && (
          <div style={styles.panel}>
            <h2 style={{ marginTop: 0 }}>{lang === 'es' ? 'Comunidad y Beneficios' : 'Community & Benefits'}</h2>
            <form onSubmit={compartirBeneficio} style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '22px' }}>
              <input type="text" style={styles.input} placeholder={lang === 'es' ? 'Escribe un beneficio o experiencia...' : 'Write a benefit or experience...'} value={benTexto} onChange={(e) => setBenTexto(e.target.value)} />
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <select style={styles.input} value={benCategoria} onChange={(e) => setBenCategoria(e.target.value)}>
                  <option>{lang === 'es' ? 'Personal' : 'Personal'}</option>
                  <option>{lang === 'es' ? 'Económico' : 'Economic'}</option>
                  <option>{lang === 'es' ? 'Comunitario' : 'Community'}</option>
                  <option>{lang === 'es' ? 'Ambiental' : 'Environmental'}</option>
                </select>
                <button type="submit" style={styles.btnPrimary}>{lang === 'es' ? 'Compartir' : 'Share'}</button>
              </div>
            </form>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {beneficios.map((b) => (
                <div key={b.id} style={{ backgroundColor: '#0c1d17', border: '1px solid #1b3b2f', borderRadius: '12px', padding: '16px' }}>
                  <span style={{ ...styles.badge('#065f46', '#a7f3d0'), marginBottom: '8px' }}>{b.categoria}</span>
                  <p style={{ margin: '0 0 8px', fontSize: '14px' }}>"{b.texto}"</p>
                  <small style={{ color: '#6ee7b7', fontWeight: '700' }}>{lang === 'es' ? 'Por' : 'By'}: {b.autor}</small>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'tutoriales' && (
          <div style={styles.panel}>
            <h2 style={{ marginTop: 0 }}>{lang === 'es' ? 'Guías y Tutoriales de Plantación' : 'Planting Guides & Tutorials'}</h2>
            <input type="text" style={{ ...styles.input, marginBottom: '20px' }} placeholder={lang === 'es' ? 'Buscar cultivo...' : 'Search crop...'} value={busquedaTutorial} onChange={(e) => setBusquedaTutorial(e.target.value)} />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))', gap: '16px' }}>
              {cultivos.filter(c => c.nombre.toLowerCase().includes(busquedaTutorial.toLowerCase()) || (c.nombreEn && c.nombreEn.toLowerCase().includes(busquedaTutorial.toLowerCase()))).map((c) => (
                <div key={c.id} style={{ backgroundColor: '#0c1d17', border: '1px solid #1f4738', borderRadius: '14px', padding: '18px' }}>
                  {c.imagen && (
                    <div style={{ width: '100%', height: '140px', borderRadius: '10px', overflow: 'hidden', marginBottom: '10px' }}>
                      <img src={c.imagen} alt={c.nombre} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                  )}
                  <strong style={{ fontSize: '17px', color: '#fbbf24', display: 'block', marginBottom: '8px' }}>
                    {lang === 'en' && c.nombreEn ? c.nombreEn : c.nombre}
                  </strong>
                  <p style={{ fontSize: '13px', color: '#d1fae5', margin: 0 }}>
                    {lang === 'en' && c.descripcionEn ? c.descripcionEn : c.descripcion}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'soporte' && (
          <div style={styles.panel}>
            <h2 style={{ marginTop: 0 }}>{lang === 'es' ? 'Centro de Soporte Técnico' : 'Tech Support Center'}</h2>
            <div style={{ backgroundColor: '#0c1d17', border: '1px solid #1b3b2f', borderRadius: '12px', padding: '18px', marginTop: '14px', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '14px' }}>
              <strong style={{ color: '#34d399', borderBottom: '1px solid #1e4235', paddingBottom: '8px' }}>{lang === 'es' ? 'Datos de Contacto Institucional' : 'Institutional Contact Info'}</strong>
              <div><strong>{lang === 'es' ? 'Institución' : 'Institution'}:</strong> CECyTEM Plantel Jiquipilco</div>
              <div><strong>{lang === 'es' ? 'Número Técnico' : 'Tech Phone'}:</strong> 712 108 2809</div>
              <div><strong>{lang === 'es' ? 'Correo Soporte' : 'Support Email'}:</strong> rivera2010g2010@gmail.com</div>
              <div><strong>{lang === 'es' ? 'Encargado de BD' : 'DB Manager'}:</strong> CAMILA MAXIMO GOMEZ</div>
            </div>
          </div>
        )}

        {tab === 'invitados' && esAdmin && (
          <div style={styles.panel}>
            <h2 style={{ marginTop: 0 }}>{lang === 'es' ? 'Libro de Registro de Invitados (Privado - Admin)' : 'Guest Registry (Private - Admin)'}</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {invitados.map((inv) => (
                <div key={inv.id} style={{ backgroundColor: '#0c1d17', border: '1px solid #1b3b2f', borderRadius: '12px', padding: '14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
                  {editInvitadoId === inv.id ? (
                    <div style={{ display: 'flex', gap: '8px', flex: 1, flexWrap: 'wrap' }}>
                      <input style={{ ...styles.input, maxWidth: '180px' }} value={editInvUser} onChange={(e) => setEditInvUser(e.target.value)} placeholder="Usuario" />
                      <input style={{ ...styles.input, maxWidth: '180px' }} value={editInvPass} onChange={(e) => setEditInvPass(e.target.value)} placeholder="Contraseña" />
                      <button type="button" onClick={() => guardarEdicionInvitado(inv.id)} style={styles.btnPrimary}>{lang === 'es' ? 'Guardar' : 'Save'}</button>
                      <button type="button" onClick={() => setEditInvitadoId(null)} style={styles.btnSecondary}>{lang === 'es' ? 'Cancelar' : 'Cancel'}</button>
                    </div>
                  ) : (
                    <>
                      <div>
                        <strong>→ {inv.usuario}</strong> <span style={{ color: '#6ee7b7' }}>| {lang === 'es' ? 'Contraseña' : 'Password'}: {inv.pass}</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <small style={{ color: '#a7f3d0' }}>{inv.fecha}</small>
                        <button type="button" onClick={() => { setEditInvitadoId(inv.id); setEditInvUser(inv.usuario); setEditInvPass(inv.pass); }} style={styles.btnSecondary}>{lang === 'es' ? 'Modificar' : 'Edit'}</button>
                        <button type="button" onClick={() => eliminarInvitado(inv.id)} style={styles.btnDanger}>✕</button>
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}