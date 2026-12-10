// =========================================================================
// 1. NAVEGACIÓN ENTRE MÓDULOS
// =========================================================================
const tabButtons = document.querySelectorAll('.tab-btn');
const sections = document.querySelectorAll('.module-section');

function irAModulo(targetId) {
  tabButtons.forEach(b => b.classList.toggle('active', b.dataset.target === targetId));
  sections.forEach(s => s.classList.toggle('active', s.id === targetId));
}

tabButtons.forEach(btn => {
  btn.addEventListener('click', () => irAModulo(btn.dataset.target));
});

// =========================================================================
// 2. PLANTILLA DE LOS 85 TRABAJADORES Y SUS CARGOS (CONSTRUCTORA LYA DIGITAL)
// =========================================================================
const cargosEmpresa = [
  // 1. Dirección Ejecutiva y Administrativa (10 trabajadores)
  { bloque: "1. Dirección Ejecutiva y Administrativa", cargo: "Gerente General / Representante Legal", cantidad: 1, detalle: "Riesgo I", funciones: "Definir la estrategia corporativa, aprobar presupuestos de obra e inversión tecnológica y representar legalmente a la empresa." },
  { bloque: "1. Dirección Ejecutiva y Administrativa", cargo: "Director de Operaciones y Proyectos", cantidad: 1, detalle: "Riesgo I (con visitas a V)", funciones: "Supervisar el avance físico y financiero de los 2 frentes de obra y coordinar la articulación con el área de TI." },
  { bloque: "1. Dirección Ejecutiva y Administrativa", cargo: "Coordinador de SST y Gestión Ambiental", cantidad: 1, detalle: "Riesgo V", funciones: "Diseñar, implementar y auditar los 60 Estándares Mínimos del SG-SST (Res. 0312 de 2019), liderar el COPASST y controlar planes ambientales." },
  { bloque: "1. Dirección Ejecutiva y Administrativa", cargo: "Inspector / Auxiliar de SST en Obra", cantidad: 2, detalle: "Riesgo V", funciones: "Verificar permisos de trabajo en alturas, uso de EPP, inspecciones planeadas y reportes diarios de seguridad en los 2 frentes de obra." },
  { bloque: "1. Dirección Ejecutiva y Administrativa", cargo: "Contador Público y Analista Financiero", cantidad: 1, detalle: "Riesgo I", funciones: "Gestionar estados financieros, contabilidad de costos por proyecto, impuestos y facturación electrónica." },
  { bloque: "1. Dirección Ejecutiva y Administrativa", cargo: "Coordinador de Talento Humano y Nómina", cantidad: 1, detalle: "Riesgo I", funciones: "Administrar contratación, afiliaciones a Seguridad Social (EPS, ARL, AFP), nómina de obra/oficina y bienestar laboral." },
  { bloque: "1. Dirección Ejecutiva y Administrativa", cargo: "Jefe de Compras, Licitaciones y Presupuestos", cantidad: 1, detalle: "Riesgo I", funciones: "Negociar con proveedores de materiales de construcción y hardware, gestionar pólizas y controlar el presupuesto de obra." },
  { bloque: "1. Dirección Ejecutiva y Administrativa", cargo: "Asistente Administrativo y Recepción", cantidad: 2, detalle: "Riesgo I", funciones: "Gestionar archivo documental, atención a clientes/proveedores, logística de oficina y control de inventarios administrativos." },

  // 2. División de Ingeniería de Software, BIM y TI (15 trabajadores)
  { bloque: "2. División de Ingeniería de Software, BIM y TI", cargo: "Director de Tecnología e Innovación (CTO)", cantidad: 1, detalle: "Riesgo I · Presencial", funciones: "Liderar la arquitectura del ERP propio, la estrategia BIM y la seguridad de la información de la constructora." },
  { bloque: "2. División de Ingeniería de Software, BIM y TI", cargo: "Arquitecto BIM / Modelador 3D", cantidad: 2, detalle: "Riesgo I · Presencial", funciones: "Desarrollar modelos arquitectónicos y estructurales en 3D, detectar colisiones en planos y alimentar bases de datos de cantidades de obra." },
  { bloque: "2. División de Ingeniería de Software, BIM y TI", cargo: "Desarrollador Full-Stack / Front-End", cantidad: 3, detalle: "Riesgo I · Presencial / Híbrido", funciones: "Programar y mantener las interfaces web y aplicaciones móviles usadas en obra para reportes diarios, inventarios y compras." },
  { bloque: "2. División de Ingeniería de Software, BIM y TI", cargo: "Desarrollador Back-End", cantidad: 3, detalle: "Riesgo I · Teletrabajo", funciones: "Construir APIs, lógica de negocio del ERP, integración de datos biométricos y mantenimiento de bases de datos críticas." },
  { bloque: "2. División de Ingeniería de Software, BIM y TI", cargo: "Analista de Datos", cantidad: 1, detalle: "Riesgo I · Teletrabajo", funciones: "Procesar métricas de rendimiento de obra, desviaciones presupuestales e indicadores de accidentalidad para la gerencia." },
  { bloque: "2. División de Ingeniería de Software, BIM y TI", cargo: "Ingeniero de Infraestructura y Redes (Datacenter)", cantidad: 1, detalle: "Riesgo I · Presencial", funciones: "Administrar el cuarto de racks, servidores locales, UPS, virtualización (Green IT) y enlaces de conectividad hacia los frentes de obra." },
  { bloque: "2. División de Ingeniería de Software, BIM y TI", cargo: "Analista de Calidad de Software (QA)", cantidad: 1, detalle: "Riesgo I · Híbrido", funciones: "Ejecutar pruebas funcionales y de seguridad antes de desplegar actualizaciones del ERP o de las apps móviles en campo." },
  { bloque: "2. División de Ingeniería de Software, BIM y TI", cargo: "Técnico de Soporte TI en Sitio y Obra", cantidad: 3, detalle: "Mixto (Oficina / Obra)", funciones: "Realizar mantenimiento preventivo/correctivo de equipos, instalar redes Wi-Fi, cámaras perimetrales y dar soporte a tabletas en obra." },

  // 3. Área Operativa de Construcción — 2 Frentes (60 trabajadores)
  { bloque: "3. Área Operativa de Construcción", cargo: "Ingeniero Director de Obra", cantidad: 2, detalle: "Riesgo V (1 por frente)", funciones: "Máxima autoridad técnica en cada proyecto; responde por cronogramas, calidad estructural y cumplimiento contractual." },
  { bloque: "3. Área Operativa de Construcción", cargo: "Ingeniero Residente de Obra", cantidad: 4, detalle: "Riesgo V", funciones: "Supervisar diariamente la ejecución técnica en campo, validar avances mediante el software interno y coordinar cuadrillas." },
  { bloque: "3. Área Operativa de Construcción", cargo: "Maestro General de Obra", cantidad: 2, detalle: "Riesgo V", funciones: "Dirigir directamente al personal operativo en campo, interpretar planos estructurales y controlar el rendimiento diario de actividades." },
  { bloque: "3. Área Operativa de Construcción", cargo: "Almacenista de Obra", cantidad: 2, detalle: "Riesgo V", funciones: "Controlar la entrada, salida y resguardo de materiales, herramientas y EPP en campamento usando el sistema de inventarios." },
  { bloque: "3. Área Operativa de Construcción", cargo: "Operador de Maquinaria Pesada", cantidad: 4, detalle: "Riesgo V", funciones: "Operar retroexcavadoras, minicargadores, grúas o mezcladoras cumpliendo protocolos de seguridad mecánica." },
  { bloque: "3. Área Operativa de Construcción", cargo: "Oficial de Construcción", cantidad: 18, detalle: "Riesgo V", funciones: "Ejecutar labores especializadas de mampostería, estructura en concreto, armado de acero, instalaciones hidrosanitarias y acabados." },
  { bloque: "3. Área Operativa de Construcción", cargo: "Ayudante de Obra / Obrero Raso", cantidad: 28, detalle: "Riesgo V", funciones: "Apoyar excavaciones, traslado manual de materiales, preparación de mezclas, orden, aseo y señalización de frentes de trabajo." }
];

const filtroBloqueCargo = document.getElementById('filtroBloqueCargo');
const buscarCargo = document.getElementById('buscarCargo');
const tablaCargosBody = document.getElementById('tablaCargosBody');

function renderCargos() {
  const bloque = filtroBloqueCargo.value;
  const q = buscarCargo.value.toLowerCase().trim();

  const filtrados = cargosEmpresa.filter(c => {
    const okBloque = bloque === 'Todos' || c.bloque === bloque;
    const okTexto =
      c.cargo.toLowerCase().includes(q) ||
      c.funciones.toLowerCase().includes(q) ||
      c.detalle.toLowerCase().includes(q);
    return okBloque && okTexto;
  });

  const totalMostrados = filtrados.reduce((acc, item) => acc + item.cantidad, 0);

  tablaCargosBody.innerHTML = filtrados.map(c => `
    <tr>
      <td>${c.bloque}</td>
      <td><strong>${c.cargo}</strong></td>
      <td><strong>${c.cantidad}</strong></td>
      <td>${c.detalle}</td>
      <td>${c.funciones}</td>
    </tr>
  `).join('') + `
    <tr style="background:#eef2ff; font-weight:700;">
      <td colspan="2">Total de trabajadores en los cargos mostrados</td>
      <td>${totalMostrados}</td>
      <td colspan="2">Planta total de Constructora LYA Digital S.A.S.: 85 trabajadores</td>
    </tr>
  `;
}

filtroBloqueCargo.addEventListener('change', renderCargos);
buscarCargo.addEventListener('input', renderCargos);
renderCargos();

// =========================================================================
// 3. MATRIZ DE PELIGROS GTC 45
// =========================================================================
let matrizPeligros = [
  { area: "Desarrollo de Software", clasificacion: "Biomecánico", peligro: "Posturas prolongadas frente al computador y movimientos repetitivos en teclado y ratón", efectos: "Síndrome del túnel carpiano, epicondilitis, lumbalgia", nivel: "Alto", control: "Sillas ergonómicas certificadas, pausas activas a las 10:00 a. m. y 3:00 p. m." },
  { area: "Desarrollo de Software", clasificacion: "Físico", peligro: "Exposición continua a luz artificial y pantallas de visualización de datos", efectos: "Fatiga visual, sequedad ocular, cefalea", nivel: "Medio", control: "Iluminación a 500 lux, filtros de luz azul y regla visual 20-20-20" },
  { area: "Desarrollo de Software", clasificacion: "Psicosocial", peligro: "Alta carga mental por entregas urgentes del ERP y fallos críticos", efectos: "Estrés laboral, agotamiento mental", nivel: "Alto", control: "Política de desconexión laboral, sprints planificados y CCL (Res. 3461/2025)" },
  { area: "Cuarto de Servidores / TI", clasificacion: "Eléctrico", peligro: "Contacto con cableado estructurado, regletas sobrecargadas o bancos de baterías UPS", efectos: "Electrocución, quemaduras, cortocircuito", nivel: "Muy Alto", control: "Bloqueo y etiquetado (LOTO), polo a tierra y extintor de agente limpio" },
  { area: "Cuarto de Servidores / TI", clasificacion: "Físico", peligro: "Cambios bruscos de temperatura (aire acondicionado intenso) y ruido de racks", efectos: "Afecciones respiratorias, fatiga auditiva", nivel: "Medio", control: "Aislamiento acústico, restricción de permanencia y protección auditiva en mantenimiento" },
  { area: "Cuarto de Servidores / TI", clasificacion: "Locativo y Mecánico", peligro: "Cables de red sueltos y traslado de servidores en espacios reducidos", efectos: "Caídas al mismo nivel, golpes, lesiones lumbares", nivel: "Medio", control: "Canalización de cableado, baldosas niveladas y ayudas mecánicas" },
  { area: "Frentes de Obra", clasificacion: "Locativo y Mecánico", peligro: "Trabajo en alturas (>= 2,00 m), caída de objetos, zanjas sin señalizar y maquinaria pesada", efectos: "Politraumatismos, fracturas, fatalidad", nivel: "Muy Alto", control: "Resolución 4272/2021, permiso de alturas, arnés con línea de vida y demarcación" },
  { area: "Frentes de Obra", clasificacion: "Biomecánico", peligro: "Manipulación manual de cargas pesadas (bultos de cemento, varillas) y excavación", efectos: "Trastornos musculares, hernias discales", nivel: "Alto", control: "Ayudas mecánicas, levantamiento en equipo y calistenia previa" },
  { area: "Frentes de Obra", clasificacion: "Físico", peligro: "Ruido continuo de maquinaria amarilla, vibraciones y radiación solar directa", efectos: "Hipoacusia neurosensorial, golpe de calor", nivel: "Alto", control: "Doble protección auditiva, hidratación, bloqueador solar y rotación" },
  { area: "Frentes de Obra", clasificacion: "Eléctrico", peligro: "Instalaciones eléctricas provisionales de obra y cables expuestos en zonas húmedas", efectos: "Choque eléctrico, arco eléctrico", nivel: "Muy Alto", control: "Tableros con protección diferencial (GFCI), inspecciones diarias y EPP dieléctrico" },
  { area: "Teletrabajo / Híbrido", clasificacion: "Biomecánico", peligro: "Puesto de trabajo en casa sin silla ergonómica ni altura adecuada de pantalla", efectos: "Cervicalgia, dorsalgia, fatiga visual", nivel: "Medio", control: "Inspección virtual de Teletrabajo Seguro previa y guía ergonómica" }
];

const filtroArea = document.getElementById('filtroArea');
const filtroClasificacion = document.getElementById('filtroClasificacion');
const filtroNivel = document.getElementById('filtroNivel');
const tablaMatrizBody = document.getElementById('tablaMatrizBody');

function renderMatriz() {
  const area = filtroArea.value;
  const clas = filtroClasificacion.value;
  const nivel = filtroNivel.value;

  const filtrados = matrizPeligros.filter(item =>
    (area === 'Todas' || item.area === area) &&
    (clas === 'Todas' || item.clasificacion === clas) &&
    (nivel === 'Todos' || item.nivel === nivel)
  );

  document.getElementById('kpiTotal').textContent = filtrados.length;
  document.getElementById('kpiAltos').textContent = filtrados.filter(i => i.nivel === 'Alto' || i.nivel === 'Muy Alto').length;
  document.getElementById('kpiMedios').textContent = filtrados.filter(i => i.nivel === 'Medio').length;

  tablaMatrizBody.innerHTML = filtrados.map(item => {
    const claseNivel = item.nivel === 'Muy Alto' ? 'risk-muy-alto' : item.nivel === 'Alto' ? 'risk-alto' : 'risk-medio';
    return `
      <tr>
        <td><strong>${item.area}</strong></td>
        <td>${item.clasificacion}</td>
        <td>${item.peligro}</td>
        <td>${item.efectos}</td>
        <td><span class="risk-pill ${claseNivel}">${item.nivel}</span></td>
        <td>${item.control}</td>
      </tr>
    `;
  }).join('');
}

[filtroArea, filtroClasificacion, filtroNivel].forEach(el => el.addEventListener('change', renderMatriz));
document.getElementById('btnLimpiarFiltros').addEventListener('click', () => {
  filtroArea.value = 'Todas';
  filtroClasificacion.value = 'Todas';
  filtroNivel.value = 'Todos';
  renderMatriz();
});

// Modal registrar peligro
const modalPeligro = document.getElementById('modalPeligro');
document.getElementById('btnAbrirModalPeligro').addEventListener('click', () => modalPeligro.classList.remove('hidden'));
document.getElementById('btnCerrarModal').addEventListener('click', () => modalPeligro.classList.add('hidden'));
document.getElementById('formNuevoPeligro').addEventListener('submit', e => {
  e.preventDefault();
  matrizPeligros.unshift({
    area: document.getElementById('nuevoArea').value,
    clasificacion: document.getElementById('nuevaClasificacion').value,
    peligro: document.getElementById('nuevoPeligroTexto').value,
    efectos: document.getElementById('nuevosEfectos').value,
    nivel: document.getElementById('nuevoNivel').value,
    control: document.getElementById('nuevoControl').value
  });
  e.target.reset();
  modalPeligro.classList.add('hidden');
  renderMatriz();
});

renderMatriz();

// =========================================================================
// 4. TEMPORIZADOR 20-20-20
// =========================================================================
let segundosRestantes = 20 * 60;
let intervaloTimer = null;
const timerDisplay = document.getElementById('timerDisplay');
const timerStatus = document.getElementById('timerStatus');

function actualizarDisplayTimer() {
  const min = String(Math.floor(segundosRestantes / 60)).padStart(2, '0');
  const seg = String(segundosRestantes % 60).padStart(2, '0');
  timerDisplay.textContent = `${min}:${seg}`;
}

function iniciarCuenta(segundos, mensajeActivo, mensajeFin) {
  clearInterval(intervaloTimer);
  segundosRestantes = segundos;
  timerStatus.textContent = mensajeActivo;
  actualizarDisplayTimer();
  intervaloTimer = setInterval(() => {
    segundosRestantes--;
    actualizarDisplayTimer();
    if (segundosRestantes <= 0) {
      clearInterval(intervaloTimer);
      timerStatus.textContent = mensajeFin;
    }
  }, 1000);
}

document.getElementById('btnIniciarTimer').addEventListener('click', () => {
  iniciarCuenta(20 * 60, 'En curso: enfoque en pantalla (20 minutos)...', '¡Tiempo cumplido! Mira a 6 metros durante 20 segundos.');
});
document.getElementById('btnSimularAlerta').addEventListener('click', () => {
  iniciarCuenta(20, 'Descanso ocular activo: mira un punto lejano a 6 metros...', 'Descanso visual completado. Puedes continuar.');
});
document.getElementById('btnReiniciarTimer').addEventListener('click', () => {
  clearInterval(intervaloTimer);
  segundosRestantes = 20 * 60;
  actualizarDisplayTimer();
  timerStatus.textContent = 'Listo para iniciar ciclo de trabajo';
});

// =========================================================================
// 5. GLOSARIO TÉCNICO (30 TÉRMINOS) Y LEGISLACIÓN BÁSICA (20 PUNTOS)
// =========================================================================
const glosarioTerminos = [
  { termino: "1. Peligro", def: "Fuente, situación o acto con potencial de causar daño en la salud de los trabajadores, en los equipos o en las instalaciones.", ej: "Cable de alimentación de una UPS pelado sobre el piso técnico del cuarto de servidores." },
  { termino: "2. Riesgo", def: "Combinación de la probabilidad de que ocurra una o más exposiciones o eventos peligrosos y la severidad del daño.", ej: "Caída a distinto nivel al subir a una escalera metálica sin estabilizar para instalar una antena Wi-Fi en obra." },
  { termino: "3. Matriz de Peligros (IPER / GTC 45)", def: "Metodología sistemática para identificar peligros, evaluar y valorar riesgos laborales por proceso y cargo.", ej: "Clasificar como 'No Aceptable' el riesgo biomecánico de desarrolladores front-end sin sillas ergonómicas." },
  { termino: "4. Jerarquía de Controles", def: "Método estructurado para seleccionar medidas de intervención: Eliminación, Sustitución, Ingeniería, Administrativos y EPP.", ej: "Aislamiento acústico en el cuarto de racks y restricción de tiempo antes de recurrir a tapa oídos." },
  { termino: "5. Bloqueo y Etiquetado", def: "Procedimiento que garantiza que equipos energizados sean desconectados y asegurados con candados y tarjetas antes de mantenimiento.", ej: "Cortar el breaker e instalar candado personal y tarjeta 'No Energizar' antes de cambiar baterías de la UPS." },
  { termino: "6. Pausa Activa", def: "Breves descansos durante la jornada (5 a 10 min) con ejercicios de movilidad articular, estiramiento y descanso visual.", ej: "Notificación interna a las 10:00 a. m. y 3:00 p. m. para estirar muñecas, cuello y enfocar de lejos." },
  { termino: "7. Plan de Emergencias", def: "Conjunto de procedimientos y recursos organizados para prevenir, preparar y responder ante eventos críticos.", ej: "Alarma sonora, corte eléctrico, uso de extintor y evacuación al punto de encuentro ante conato en tablero." },
  { termino: "8. Extintor", def: "Dispositivo portátil de agente limpio (gas no conductor) para fuegos Clase B y Clase C sin dejar residuos corrosivos.", ej: "Extintor de agente limpio en la entrada del cuarto de servidores para no dañar tarjetas electrónicas." },
  { termino: "9. Ergonomía", def: "Disciplina que adapta el puesto de trabajo, herramientas y entorno a las capacidades fisiológicas y psicológicas del trabajador.", ej: "Monitores a la línea visual, soportes lumbares ajustables y reposapiés en estaciones de desarrollo." },
  { termino: "10. Trastorno Muscular", def: "Lesión o alteración de músculos, tendones, nervios o articulaciones por esfuerzos repetitivos, posturas o cargas.", ej: "Dolor de espalda en obra por levantar bultos de cemento o bloques sin ayuda mecánica." },
  { termino: "11. Trabajo en Alturas", def: "Toda labor realizada a altura igual o superior a 2,00 metros sobre un nivel inferior (Resolución 4272 de 2021).", ej: "Técnico de redes instalando cámaras en poste de 4 m en obra con certificado, permiso y arnés anclado." },
  { termino: "12. Elemento de Protección Personal", def: "Dispositivo o indumentaria llevada por el trabajador para protegerlo contra uno o varios riesgos.", ej: "Casco, gafas de seguridad y botas con puntera reforzada para personal TI que visita un frente de obra." },
  { termino: "13. Acto Inseguro", def: "Comportamiento, acción u omisión del trabajador que viola un procedimiento de seguridad y aumenta la probabilidad de accidente.", ej: "Conectar tres regletas eléctricas en cadena ('efecto cascada') bajo el escritorio." },
  { termino: "14. Condición Insegura", def: "Situación física o ambiental defectuosa en instalaciones, equipos o herramientas que puede provocar un accidente.", ej: "Baldosa partida y desnivelada en el cuarto de servidores al trasladar equipos." },
  { termino: "15. Incidente de Trabajo", def: "Suceso en el trabajo con potencial de ser accidente, donde hubo personas involucradas sin lesiones ni daños.", ej: "Analista de QA tropieza con un cable de red suelto en el pasillo sin caer; se reporta para canalizarlo." },
  { termino: "16. Accidente de Trabajo", def: "Todo suceso repentino por causa o con ocasión del trabajo que produzca lesión orgánica, perturbación funcional, invalidez o muerte.", ej: "Quemadura de primer grado en mano al manipular una fuente de poder sin desconectarla; atención con ARL." },
  { termino: "17. Enfermedad Laboral", def: "Patología contraída como resultado de la exposición a factores de riesgo inherentes a la actividad laboral.", ej: "Síndrome del túnel carpiano o del manguito rotador calificado por la ARL en desarrollador con 6 años." },
  { termino: "18. Riesgo Psicosocial", def: "Condiciones organizacionales, de la tarea y del entorno social que pueden afectar el bienestar físico, psíquico o social.", ej: "Jornadas extendidas por lanzamiento crítico del ERP; se aplica política de desconexión y compensación." },
  { termino: "19. Fatiga Visual", def: "Síntomas oculares y visuales (sequedad, ardor, visión borrosa, cefalea) por enfoque prolongado frente a pantallas.", ej: "Ajuste de iluminación ambiental a 500 lux y activación de filtros de luz azul en monitores." },
  { termino: "20. Teletrabajo Seguro", def: "Modalidad laboral fuera de las instalaciones usando TIC bajo condiciones verificadas de seguridad y ergonomía.", ej: "Inspección virtual del puesto en casa (tomas eléctricas, iluminación y silla) antes de autorizar trabajo remoto." },
  { termino: "21. Permiso de Trabajo", def: "Autorización escrita y firmada que verifica condiciones y controles antes de ejecutar una tarea de alto riesgo.", ej: "Permiso de Trabajo Eléctrico avalado por SST antes de intervenir el tablero principal de racks." },
  { termino: "22. Inspección Planeada de Seguridad", def: "Recorrido sistemático y programado con listas de chequeo para detectar condiciones inseguras y verificar controles.", ej: "Recorrido semanal del COPASST en cuarto de servidores y estaciones registrando hallazgos en la app interna." },
  { termino: "23. COPASST", def: "Comité Paritario de Seguridad y Salud en el Trabajo; organismo paritario de promoción y vigilancia de normas SST.", ej: "Integrado por 2 representantes de obra y 2 de TI/administración en Constructora LYA Digital." },
  { termino: "24. Brigada de Emergencias", def: "Grupo de trabajadores organizados, capacitados y entrenados voluntariamente para actuar antes, durante y después de emergencias.", ej: "Desarrolladores e ingenieros residentes que guían la evacuación y verifican conteo ante un sismo." },
  { termino: "25. Señalización de Seguridad", def: "Estímulos visuales, acústicos o táctiles estandarizados que advierten peligros, prohíben acciones o indican rutas.", ej: "Señal amarilla de 'Riesgo Eléctrico' y señal azul de 'Acceso Solo Personal Autorizado' en cuarto de racks." },
  { termino: "26. Hoja de Datos de Seguridad (FDS)", def: "Documento técnico (SGA) con información detallada sobre peligros, manejo seguro y emergencias de sustancias químicas.", ej: "FDS digitales disponibles en el software SST para alcohol isopropílico en TI y solventes/pinturas en obra." },
  { termino: "27. RAEE", def: "Residuos de Aparatos Eléctricos y Electrónicos al final de su vida útil que requieren gestión diferenciada.", ej: "Discos duros dañados, monitores quemados y baterías UPS entregados a gestor ambiental certificado." },
  { termino: "28. RCD", def: "Residuos de Construcción y Demolición generados en excavación, construcción o remodelación (concreto, ladrillo, acero).", ej: "Separación en puntos ecológicos de obra y entrega a planta de aprovechamiento con certificado." },
  { termino: "29. Green IT", def: "Prácticas orientadas al diseño, uso y disposición eficiente y sostenible de recursos tecnológicos.", ej: "Virtualización de 8 servidores físicos en 2 de alta eficiencia, reduciendo 45% el consumo eléctrico." },
  { termino: "30. Investigación de Accidentes e Incidentes", def: "Proceso sistemático para determinar causas básicas e inmediatas de un evento y prevenir su repetición.", ej: "Aplicación de metodología '5 Porqués' tras descarga leve en un rack sin puesta a tierra." }
];

const legislacionPuntos = [
  { num: "1. Ley 100 de 1993", tema: "Componentes del Sistema de Seguridad Social Integral", desc: "Pensiones (Libro I), Salud — SGSSS (Libro II), Riesgos Laborales — SGRL (Libro III, mod. Ley 1562/2012) y Servicios Sociales Complementarios (Libro IV). Afiliación integral desde el día 1 en LYA Digital." },
  { num: "2. Siglas y Acrónimos", tema: "EPS, ARL, IPS, PBS, ADRES y AFP", desc: "EPS (Entidad Promotora de Salud), ARL (Administradora de Riesgos Laborales), IPS (Institución Prestadora de Servicios de Salud), PBS (Plan de Beneficios en Salud), ADRES (Administradora de Recursos del SGSSS) y AFP (Fondos de Pensiones y Cesantías)." },
  { num: "3. Ley 1438 de 2011", tema: "Regímenes del SGSSS", desc: "Régimen Contributivo (personas con capacidad de pago; aplica a los 85 trabajadores) y Régimen Subsidiado (población pobre y vulnerable financiada por Estado/ADRES)." },
  { num: "4. Resolución 2013 de 1986", tema: "Objeto de la Resolución", desc: "Reglamenta organización y funcionamiento de Comités de Medicina, Higiene y Seguridad Industrial (hoy COPASST) en empresas con 10 o más trabajadores." },
  { num: "5. Definición COPASST", tema: "¿Qué es el COPASST?", desc: "Organismo interno de promoción, vigilancia y control de normas y reglamentos de SST (Decreto 1443/2014 y Decreto 1072/2015). Función preventiva y participativa." },
  { num: "6. Composición COPASST", tema: "Conformación según tamaño de plantilla", desc: "10–49: 1 por parte; 50–499: 2 por parte; 500–999: 3 por parte; 1.000+: 4 por parte. Con 85 trabajadores, LYA Digital conforma 2 principales y 2 suplentes por empleador y 2 + 2 por trabajadores." },
  { num: "7. Reuniones COPASST", tema: "Periodicidad y lugar", desc: "Ordinaria al menos 1 vez al mes en jornada laboral y extraordinaria dentro de los 5 días tras accidente grave/mortal o riesgo inminente. Al menos 4 horas semanales en jornada normal; admite apoyo virtual." },
  { num: "8. Elección COPASST", tema: "Representantes empleador y trabajadores", desc: "Empleador: nombrados directamente por el empleador/representante legal. Trabajadores: elegidos por votación libre, secreta y democrática." },
  { num: "9. Decreto 1477 de 2014", tema: "Tabla de Enfermedades Laborales", desc: "Doble entrada (agentes de riesgo y grupos de enfermedades) para calificar túnel carpiano/estrés en TI e hipoacusia/lumbalgias en obra." },
  { num: "10. Resolución 3461 de 2025", tema: "Comités de Convivencia Laboral (CCL)", desc: "Actualiza y reglamenta conformación, funcionamiento y obligaciones de los CCL (derogando Res. 652 y 1356 de 2012), con confidencialidad y reuniones virtuales." },
  { num: "11. Ley 1010 de 2006 (Art. 2)", tema: "Modalidades de Acoso Laboral", desc: "Maltrato, persecución, discriminación, entorpecimiento (ej: bloquear repositorios Git sin motivo), inequidad y desprotección laboral." },
  { num: "12. Res. 1401/2007 y Ley 1562/2012", tema: "Incidente, Accidente y Enfermedad Laboral", desc: "Incidente (Res. 1401 art. 3), Accidente de trabajo (Ley 1562 art. 3) y Enfermedad laboral (Ley 1562 art. 4)." },
  { num: "13. Ley 1562 de 2012 (Art. 2)", tema: "Afiliados al SGRL", desc: "Obligatorios: dependientes, servidores públicos, pensionados reincorporados, estudiantes/aprendices SENA en práctica con riesgo ocupacional, independientes > 1 mes o Riesgo IV–V y primera respuesta. Voluntarios: otros independientes/informales en Contributivo." },
  { num: "14. Accidente en Teletrabajo y Casa", tema: "Leyes 1562/2012, 1221/2008 y 2088/2021", desc: "Es laboral si ocurre por causa u ocasión del trabajo o bajo órdenes del empleador (descarga con portátil corporativo en jornada es laboral; cocinar en descanso es común)." },
  { num: "15. Decreto-Ley 1295/1994 (Art. 5)", tema: "Prestaciones Asistenciales", desc: "Asistencia médica, quirúrgica, terapéutica y farmacéutica, hospitalización, odontología, medicamentos, diagnósticos, prótesis/órtesis, rehabilitación física/profesional y traslados." },
  { num: "16. Ley 776 de 2002", tema: "Prestaciones Económicas", desc: "Incapacidad temporal (100% IBC hasta 180 días + 180 prorrogables), incapacidad permanente parcial (5% a <50%), pensión de invalidez (>=50%), pensión de sobrevivientes y auxilio funerario (5 a 10 SMMLV)." },
  { num: "17. Resolución 1401 de 2007", tema: "Objeto de Investigación", desc: "Establecer obligaciones y requisitos mínimos para investigar incidentes y accidentes de trabajo y evitar su recurrencia." },
  { num: "18. Res. 1401/2007 (Arts. 6 al 10)", tema: "Resumen Artículos 6 a 10", desc: "Art. 6: metodología (5 Porqués, árbol de causas, Ishikawa). Art. 7: equipo investigador (+ licencia SST en grave/mortal). Art. 8: no vinculados. Art. 9: contenido del informe. Art. 10: descripción detallada." },
  { num: "19. Resolución 0312 de 2019", tema: "Objeto de Estándares Mínimos", desc: "Definir los Estándares Mínimos del SG-SST según número de trabajadores y nivel de riesgo (Riesgo I a V)." },
  { num: "20. Estándares y Clasificación LYA", tema: "Aplicación de los 60 Estándares Mínimos", desc: "7 estándares (<=10 Riesgo I–III), 21 estándares (11–50 Riesgo I–III) y 60 estándares (>50 Riesgo I–V o <=50 Riesgo IV–V). Con 85 trabajadores y Riesgo V (Decreto 768/2022), aplican los Arts. 16 y 17 (60 estándares)." }
];

const glosarioGrid = document.getElementById('glosarioGrid');
const legislacionGrid = document.getElementById('legislacionGrid');

function renderGlosario(q = '') {
  const term = q.toLowerCase().trim();
  const filtrados = glosarioTerminos.filter(t =>
    t.termino.toLowerCase().includes(term) ||
    t.def.toLowerCase().includes(term) ||
    t.ej.toLowerCase().includes(term)
  );
  glosarioGrid.innerHTML = filtrados.map(t => `
    <div class="term-card">
      <h4>${t.termino}</h4>
      <p>${t.def}</p>
      <div class="term-example"><strong>Ejemplo LYA Digital:</strong> ${t.ej}</div>
    </div>
  `).join('');
}

function renderLegislacion(q = '') {
  const term = q.toLowerCase().trim();
  const filtrados = legislacionPuntos.filter(p =>
    p.num.toLowerCase().includes(term) ||
    p.tema.toLowerCase().includes(term) ||
    p.desc.toLowerCase().includes(term)
  );
  legislacionGrid.innerHTML = filtrados.map(p => `
    <div class="term-card">
      <span class="law-tag">${p.num}</span>
      <h4>${p.tema}</h4>
      <p>${p.desc}</p>
    </div>
  `).join('');
}

document.getElementById('inputGlosario').addEventListener('input', e => renderGlosario(e.target.value));
document.getElementById('inputLegislacion').addEventListener('input', e => renderLegislacion(e.target.value));
renderGlosario();
renderLegislacion();

// =========================================================================
// 6. LOS 10 PLANOS DE LA EMPRESA CON SU DESCRIPCIÓN
// =========================================================================
const diezPlanos = [
  { num: 1, titulo: "Plano 1 · Implantación General y Frentes de Obra", img: "plano-1.webp", desc: "Distribución general de la sede administrativa, centro de operaciones TI y los 2 frentes de obra activos de Constructora LYA Digital S.A.S." },
  { num: 2, titulo: "Plano 2 · Oficina Principal y Estaciones de Desarrollo", img: "plano-2.webp", desc: "Distribución de estaciones de programación y modelado 3D, iluminación a 500 lux y pasillos libres de obstáculos." },
  { num: 3, titulo: "Plano 3 · Sala de Servidores / Cuarto de Racks", img: "plano-3.webp", desc: "Ubicación de racks, sistema de climatización 24/7, bancos UPS, cableado estructurado y extintor de agente limpio." },
  { num: 4, titulo: "Plano 4 · Red Eléctrica y Bloqueo / Etiquetado", img: "plano-4.webp", desc: "Tableros eléctricos principales, circuitos independientes para servidores y acometidas provisionales seguras en obra." },
  { num: 5, titulo: "Plano 5 · Conectividad, Cámaras y Redes en Campamentos", img: "plano-5.webp", desc: "Infraestructura inalámbrica Wi-Fi en frentes de obra, enlaces de datos y cámaras de seguridad perimetral." },
  { num: 6, titulo: "Plano 6 · Rutas de Evacuación y Plan de Emergencias", img: "plano-6.webp", desc: "Salidas de emergencia, rutas señalizadas, ubicación de extintores, botiquines y puntos de encuentro externos." },
  { num: 7, titulo: "Plano 7 · Señalización SST y Zonas de Riesgo", img: "plano-7.webp", desc: "Demarcación de áreas de trabajo en alturas (>= 2,00 m), excavaciones, operación de maquinaria pesada y acceso restringido." },
  { num: 8, titulo: "Plano 8 · Almacén de Obra, EPP y Sustancias (FDS)", img: "plano-8.webp", desc: "Organización de bodega de materiales, entrega de EPP y almacenamiento seguro de químicos/solventes con hojas FDS." },
  { num: 9, titulo: "Plano 9 · Puntos Ecológicos y Gestión de Residuos (RCD / RAEE)", img: "plano-9.webp", desc: "Zonas de acopio diferenciado para escombros/RCD en obra y contenedores cerrados para residuos electrónicos/RAEE en TI." },
  { num: 10, titulo: "Plano 10 · Puesto de Trabajo Ideal del Desarrollador", img: "plano-10.webp", desc: "Diseño ergonómico de silla certificada, altura de monitores, ubicación de periféricos y canalización eléctrica." }
];

const planosGrid = document.getElementById('planosGrid');

function renderPlanos() {
  planosGrid.innerHTML = diezPlanos.map((p, i) => `
    <article class="plano-card">
      <div class="plano-thumb-box" onclick="abrirModalPlano(${i})">
        <img
          src="${p.img}"
          alt="${p.titulo}"
          class="plano-thumb"
          onerror="this.style.display='none'; this.nextElementSibling.style.display='block';"
        />
        <div class="plano-placeholder" style="display:none;">
          Imagen: <code>${p.img}</code><br/>(Sube este archivo a la carpeta <strong>img/</strong>)
        </div>
      </div>
      <div class="plano-body">
        <div>
          <h4>${p.titulo}</h4>
          <p style="margin-top:6px;">${p.desc}</p>
        </div>
        <button type="button" class="btn btn-secondary" onclick="abrirModalPlano(${i})">
          Ver plano amplio
        </button>
      </div>
    </article>
  `).join('');
}

window.abrirModalPlano = function(index) {
  const p = diezPlanos[index];
  document.getElementById('modalPlanoTitulo').textContent = p.titulo;
  document.getElementById('modalPlanoImg').src = p.img;
  document.getElementById('modalPlanoImg').alt = p.titulo;
  document.getElementById('modalPlanoDesc').textContent = p.desc;
  document.getElementById('modalPlano').classList.remove('hidden');
};

window.cerrarModalPlano = function() {
  document.getElementById('modalPlano').classList.add('hidden');
};

renderPlanos();

// =========================================================================
// 7. CHECKLIST QA DE INSPECCIÓN DEL PUESTO
// =========================================================================
const itemsChecklist = [
  "Monitor ubicado con el borde superior a la altura de los ojos y entre 50 y 70 cm de distancia.",
  "Silla ergonómica con apoyo lumbar ajustado y pies apoyados completamente en el suelo o reposapiés.",
  "Iluminación ambiental adecuada (500 lux) sin reflejos ni deslumbramiento en pantalla.",
  "Teclado y ratón al mismo nivel manteniendo muñecas rectas y hombros relajados.",
  "Cables eléctricos y de red canalizados sin regletas sobrecargadas en cascada.",
  "Pausas activas ejecutadas a las 10:00 a. m. y 3:00 p. m. junto con regla visual 20-20-20.",
  "Extintor de agente limpio, ruta de evacuación y señalización visible en el área."
];

const checklistContainer = document.getElementById('checklistContainer');
const qaScore = document.getElementById('qaScore');

function renderChecklist() {
  checklistContainer.innerHTML = itemsChecklist.map((texto, idx) => `
    <label class="check-item">
      <input type="checkbox" class="qa-check" data-idx="${idx}" />
      <span>${texto}</span>
    </label>
  `).join('');

  document.querySelectorAll('.qa-check').forEach(chk => {
    chk.addEventListener('change', actualizarPuntajeQA);
  });
  actualizarPuntajeQA();
}

function actualizarPuntajeQA() {
  const checks = document.querySelectorAll('.qa-check');
  const marcados = Array.from(checks).filter(c => c.checked).length;
  const pct = Math.round((marcados / checks.length) * 100);
  qaScore.textContent = `${pct}%`;
}

document.getElementById('btnResetChecklist').addEventListener('click', renderChecklist);
renderChecklist();