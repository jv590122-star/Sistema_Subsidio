const modules = [
  {
    id: "beneficiarios", label: "Beneficiarios", icon: "◉", group: "Registro",
    subs: [
      { id: "registro", title: "Ingreso de datos", description: "Registro y consulta del padrón de personas beneficiarias.", fields: [["name", "Nombre completo", "text", true], ["ci", "Cédula / documento", "text", true], ["phone", "Teléfono", "tel"], ["region", "Departamento / municipio", "text", true], ["activity", "Actividad económica", "text"], ["state", "Estado", "select", true, ["Activo", "En revisión", "Suspendido"]]], columns: [["name", "Beneficiario"], ["ci", "Documento"], ["region", "Ubicación"], ["phone", "Teléfono"], ["state", "Estado"]] },
      { id: "vehiculos", title: "Registro vehicular", description: "Vehículos vinculados a los beneficiarios del programa.", fields: [["ci", "Cédula del beneficiario", "text", true], ["plate", "Placa", "text", true], ["brand", "Marca y modelo", "text", true], ["vehicleType", "Tipo de vehículo", "select", true, ["Automóvil", "Motocicleta", "Transporte público", "Carga", "Maquinaria agrícola", "Otro"]], ["fuel", "Combustible", "select", true, ["Gasolina", "Diésel", "GLP"]]], columns: [["ci", "Documento"], ["plate", "Placa"], ["brand", "Vehículo"], ["vehicleType", "Tipo"], ["fuel", "Combustible"]] },
      { id: "socioeconomico", title: "Registro socioeconómico", description: "Evaluación de vulnerabilidad con los ponderadores definidos en el sistema.", fields: [["ci", "Cédula del beneficiario", "text", true], ["ipc", "IPC (0–100)", "number", true, null, 0, 100], ["poverty", "Pobreza · P (0–100)", "number", true, null, 0, 100], ["nv", "Necesidad · NV (0–100)", "number", true, null, 0, 100], ["household", "Personas en el hogar", "number", false, null, 1, 30]], columns: [["ci", "Documento"], ["ipc", "IPC"], ["poverty", "P"], ["nv", "NV"], ["iv", "Índice IV"], ["classification", "Clasificación"]] }
    ]
  },
  {
    id: "cupos", label: "Asignación de cupos", icon: "▤", group: "Subsidio",
    subs: [
      { id: "calculo", title: "Cálculo de cupo", description: "Estimación configurable del cupo subsidiado. El ajuste se aplica sobre la base ingresada.", fields: [["ci", "Cédula del beneficiario", "text", true], ["baseLiters", "Cupo base (litros)", "number", true, null, 1], ["adjustment", "Ajuste (%)", "number", false, null, -100, 500], ["period", "Periodo", "month", true]], columns: [["ci", "Documento"], ["baseLiters", "Base (L)"], ["adjustment", "Ajuste"], ["liters", "Cupo calculado"], ["period", "Periodo"], ["status", "Estado"]] },
      { id: "aprobacion", title: "Aprobación de cupo", description: "Registro de la decisión institucional para una asignación.", fields: [["ci", "Cédula del beneficiario", "text", true], ["liters", "Cupo autorizado (litros)", "number", true, null, 1], ["period", "Periodo", "month", true], ["approver", "Responsable", "text", true], ["decision", "Decisión", "select", true, ["Aprobado", "Rechazado"]]], columns: [["ci", "Documento"], ["liters", "Cupo (L)"], ["period", "Periodo"], ["approver", "Responsable"], ["status", "Decisión"]] },
      { id: "estaciones", title: "Estaciones de servicio", description: "Directorio de estaciones que participan en la distribución.", fields: [["name", "Nombre de estación", "text", true], ["code", "Código", "text", true], ["region", "Ubicación", "text", true], ["manager", "Responsable", "text"], ["state", "Estado", "select", true, ["Activa", "Inactiva"]]], columns: [["name", "Estación"], ["code", "Código"], ["region", "Ubicación"], ["manager", "Responsable"], ["state", "Estado"]] }
    ]
  },
  {
    id: "entregas", label: "Entregas", icon: "⇄", group: "Distribución",
    subs: [
      { id: "validacion", title: "Validación del beneficiario", description: "Comprueba inscripción y cupo aprobado antes de una entrega.", fields: [["ci", "Cédula del beneficiario", "text", true], ["station", "Estación de servicio", "text"], ["operator", "Usuario que valida", "text", true]], columns: [["ci", "Documento"], ["beneficiary", "Beneficiario"], ["station", "Estación"], ["validation", "Resultado"], ["createdAt", "Fecha"]] },
      { id: "registro", title: "Registro de entrega", description: "Registra litros entregados y valida que no excedan el saldo autorizado.", fields: [["ci", "Cédula del beneficiario", "text", true], ["station", "Estación de servicio", "text", true], ["liters", "Litros entregados", "number", true, null, 0.1], ["fuel", "Combustible", "select", true, ["Gasolina", "Diésel", "GLP"]], ["operator", "Operador", "text", true]], columns: [["ci", "Documento"], ["beneficiary", "Beneficiario"], ["station", "Estación"], ["liters", "Litros"], ["fuel", "Combustible"], ["createdAt", "Fecha"]] },
      { id: "reporte", title: "Subsidios asignados", description: "Consulta las entregas y asignaciones registradas en el sistema.", fields: [["period", "Periodo", "month", true], ["region", "Departamento / municipio", "text"], ["preparedBy", "Preparado por", "text"]], columns: [["period", "Periodo"], ["region", "Ubicación"], ["preparedBy", "Preparado por"], ["summary", "Resumen"], ["createdAt", "Fecha"]] }
    ]
  },
  {
    id: "consumo", label: "Consumo", icon: "◷", group: "Distribución",
    subs: [
      { id: "historial", title: "Historial de consumo", description: "Consolida el consumo observado frente al cupo mensual.", fields: [["ci", "Cédula del beneficiario", "text", true], ["period", "Periodo", "month", true], ["consumed", "Consumo acumulado (L)", "number", true, null, 0], ["monthlyQuota", "Cupo mensual (L)", "number", true, null, 0.1]], columns: [["ci", "Documento"], ["period", "Periodo"], ["consumed", "Consumo (L)"], ["monthlyQuota", "Cupo (L)"], ["ia", "Uso del cupo"]] },
      { id: "analisis", title: "Análisis del consumo", description: "Índice de aprovechamiento: IA = (consumo acumulado / cupo mensual) × 100.", fields: [["ci", "Cédula del beneficiario", "text", true], ["period", "Periodo", "month", true], ["consumed", "Consumo acumulado · CA (L)", "number", true, null, 0], ["monthlyQuota", "Cupo mensual · CM (L)", "number", true, null, 0.1]], columns: [["ci", "Documento"], ["period", "Periodo"], ["consumed", "CA (L)"], ["monthlyQuota", "CM (L)"], ["ia", "IA (%)"], ["assessment", "Lectura"]] },
      { id: "consulta", title: "Consulta de entregas", description: "Filtra las transacciones por documento y periodo.", fields: [["ci", "Cédula del beneficiario", "text"], ["period", "Periodo", "month"], ["preparedBy", "Consultado por", "text"]], columns: [["ci", "Documento"], ["period", "Periodo"], ["summary", "Resultado"], ["createdAt", "Fecha"]] }
    ]
  },
  {
    id: "fiscalizacion", label: "Fiscalización", icon: "⌖", group: "Supervisión",
    subs: [
      { id: "territorial", title: "Seguimiento territorial", description: "Inspecciones y seguimiento en territorio.", fields: [["region", "Departamento / municipio", "text", true], ["site", "Lugar inspeccionado", "text", true], ["visitDate", "Fecha de visita", "date", true], ["findings", "Hallazgos", "textarea", true], ["inspector", "Inspector", "text", true]], columns: [["region", "Ubicación"], ["site", "Lugar"], ["visitDate", "Visita"], ["findings", "Hallazgos"], ["inspector", "Inspector"], ["status", "Estado"]] },
      { id: "auditoria", title: "Auditoría operativa", description: "Revisión de procesos, documentación y cumplimiento operativo.", fields: [["area", "Área auditada", "text", true], ["reference", "Referencia / expediente", "text"], ["auditDate", "Fecha", "date", true], ["result", "Resultado", "select", true, ["Conforme", "Observación", "No conforme"]], ["notes", "Observaciones", "textarea"]], columns: [["area", "Área"], ["reference", "Referencia"], ["auditDate", "Fecha"], ["result", "Resultado"], ["status", "Seguimiento"]] },
      { id: "institucional", title: "Control institucional", description: "Controles y compromisos institucionales.", fields: [["institution", "Institución", "text", true], ["control", "Control aplicado", "text", true], ["dueDate", "Fecha de seguimiento", "date"], ["responsible", "Responsable", "text", true], ["state", "Estado", "select", true, ["Pendiente", "En curso", "Completado"]]], columns: [["institution", "Institución"], ["control", "Control"], ["dueDate", "Seguimiento"], ["responsible", "Responsable"], ["state", "Estado"]] }
    ]
  },
  {
    id: "irregularidades", label: "Irregularidades", icon: "⚑", group: "Supervisión",
    subs: [
      { id: "alertas", title: "Alertas automáticas", description: "Alertas generadas a partir de registros y reglas verificables.", fields: [["category", "Categoría", "select", true, ["Consumo atípico", "Doble registro", "Datos inconsistentes", "Entrega excedida", "Otra"]], ["ci", "Cédula relacionada", "text"], ["detail", "Detalle de la alerta", "textarea", true], ["priority", "Prioridad", "select", true, ["Baja", "Media", "Alta"]]], columns: [["category", "Alerta"], ["ci", "Documento"], ["detail", "Detalle"], ["priority", "Prioridad"], ["status", "Estado"]] },
      { id: "anomalias", title: "Identificación de anomalías", description: "Documenta una observación para revisión; la detección no implica una sanción automática.", fields: [["category", "Tipo de anomalía", "select", true, ["Consumo atípico", "Múltiples vehículos", "Registro duplicado", "Otro"]], ["ci", "Cédula relacionada", "text", true], ["evidence", "Descripción / evidencia", "textarea", true], ["priority", "Prioridad", "select", true, ["Baja", "Media", "Alta"]]], columns: [["category", "Tipo"], ["ci", "Documento"], ["evidence", "Descripción"], ["priority", "Prioridad"], ["status", "Estado"]] },
      { id: "casos", title: "Gestión de casos", description: "Seguimiento y resolución de casos reportados.", fields: [["caseId", "N.º de caso", "text", true], ["ci", "Cédula relacionada", "text"], ["assignedTo", "Asignado a", "text", true], ["actionTaken", "Acción / seguimiento", "textarea", true], ["status", "Estado", "select", true, ["Abierto", "En investigación", "Resuelto"]]], columns: [["caseId", "Caso"], ["ci", "Documento"], ["assignedTo", "Responsable"], ["actionTaken", "Seguimiento"], ["status", "Estado"]] },
      { id: "sanciones", title: "Sanciones", description: "Asienta una medida institucional y su fundamento.", fields: [["ci", "Cédula relacionada", "text", true], ["measure", "Medida", "select", true, ["Advertencia", "Suspensión temporal", "Derivación para revisión", "Otra"]], ["basis", "Fundamento / expediente", "text", true], ["effectiveDate", "Fecha", "date", true], ["responsible", "Responsable", "text", true]], columns: [["ci", "Documento"], ["measure", "Medida"], ["basis", "Fundamento"], ["effectiveDate", "Fecha"], ["responsible", "Responsable"]] }
    ]
  },
  {
    id: "reportes", label: "Reportes", icon: "▥", group: "Transparencia",
    subs: [
      { id: "presupuestario", title: "Reportes presupuestarios", description: "Consolida cupos, volumen entregado y montos presupuestarios ingresados.", fields: [["period", "Periodo", "month", true], ["budget", "Presupuesto asignado", "number", false, null, 0], ["currency", "Moneda", "text"], ["preparedBy", "Preparado por", "text", true]], columns: [["period", "Periodo"], ["budget", "Presupuesto"], ["currency", "Moneda"], ["summary", "Ejecución física"], ["preparedBy", "Preparado por"]] },
      { id: "indicadores", title: "Indicadores de gestión", description: "Genera indicadores descriptivos a partir de los datos guardados.", fields: [["period", "Periodo", "month", true], ["preparedBy", "Preparado por", "text", true]], columns: [["period", "Periodo"], ["beneficiaries", "Beneficiarios"], ["deliveries", "Entregas"], ["liters", "Litros"], ["alerts", "Alertas abiertas"], ["createdAt", "Fecha"]] },
      { id: "publico", title: "Portal de consulta pública", description: "Resumen de transparencia sin exponer los documentos personales del padrón.", fields: [["period", "Periodo", "month", true], ["region", "Ubicación (opcional)", "text"], ["preparedBy", "Preparado por", "text"]], columns: [["period", "Periodo"], ["region", "Ubicación"], ["beneficiaries", "Beneficiarios"], ["deliveries", "Entregas"], ["liters", "Litros"], ["createdAt", "Fecha"]] }
    ]
  },
  {
    id: "focalizacion", label: "Focalización", icon: "◎", group: "Transparencia",
    subs: [
      { id: "actualizacion", title: "Actualización de datos", description: "Actualiza evaluación socioeconómica y, opcionalmente, datos de contacto.", fields: [["ci", "Cédula del beneficiario", "text", true], ["ipc", "IPC (0–100)", "number", true, null, 0, 100], ["poverty", "Pobreza · P (0–100)", "number", true, null, 0, 100], ["nv", "Necesidad · NV (0–100)", "number", true, null, 0, 100], ["phone", "Teléfono actualizado", "tel"]], columns: [["ci", "Documento"], ["iv", "Nuevo índice IV"], ["classification", "Clasificación"], ["phone", "Teléfono"], ["createdAt", "Fecha"]] },
      { id: "clasificacion", title: "Clasificación de beneficiarios", description: "Clasificación orientativa por índice de vulnerabilidad (IV).", fields: [["ci", "Cédula del beneficiario", "text", true], ["ipc", "IPC (0–100)", "number", true, null, 0, 100], ["poverty", "Pobreza · P (0–100)", "number", true, null, 0, 100], ["nv", "Necesidad · NV (0–100)", "number", true, null, 0, 100]], columns: [["ci", "Documento"], ["iv", "Índice IV"], ["classification", "Clasificación"], ["createdAt", "Fecha"]] },
      { id: "cupo", title: "Actualización de cupo", description: "Registra el cupo aprobado actualizado para un periodo.", fields: [["ci", "Cédula del beneficiario", "text", true], ["liters", "Nuevo cupo aprobado (L)", "number", true, null, 1], ["period", "Periodo", "month", true], ["reason", "Motivo / referencia", "text", true], ["responsible", "Responsable", "text", true]], columns: [["ci", "Documento"], ["liters", "Cupo (L)"], ["period", "Periodo"], ["reason", "Motivo"], ["responsible", "Responsable"]] }
    ]
  }
];

const STORAGE_KEY = "siosc-static-v1";
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
const todayISO = () => new Date().toISOString().slice(0, 10);
const currentMonth = () => todayISO().slice(0, 7);
const dateOffset = (days) => {
  const date = new Date();
  date.setDate(date.getDate() - days);
  return date.toISOString().slice(0, 10);
};
const makeSeedData = () => ({
  beneficiaries: [
    { sub: "registro", name: "María Fernanda Rojas", ci: "5-0291-0842", phone: "7001-2468", region: "Managua", activity: "Comercio", state: "Activo", createdAt: dateOffset(9) },
    { sub: "registro", name: "José Luis Mendoza", ci: "4-0158-0671", phone: "8882-1634", region: "León", activity: "Agricultura", state: "Activo", createdAt: dateOffset(8) },
    { sub: "registro", name: "Ana Lucía Pérez", ci: "2-0310-0425", phone: "7550-8231", region: "Matagalpa", activity: "Transporte público", state: "Activo", createdAt: dateOffset(7) },
    { sub: "registro", name: "Carlos Alberto Díaz", ci: "8-0205-0954", phone: "8221-0945", region: "Chinandega", activity: "Pesca artesanal", state: "En revisión", createdAt: dateOffset(6) },
    { sub: "registro", name: "Rosa Elena López", ci: "1-0419-0732", phone: "7662-5108", region: "Masaya", activity: "Comercio", state: "Activo", createdAt: dateOffset(4) },
    { sub: "registro", name: "Pedro Antonio Ruiz", ci: "6-0124-0338", phone: "8660-7102", region: "Estelí", activity: "Agricultura", state: "Activo", createdAt: dateOffset(3) }
  ],
  quotas: [
    { sub: "calculo", ci: "5-0291-0842", baseLiters: 80, adjustment: 0, liters: 80, period: currentMonth(), status: "Aprobado", createdAt: dateOffset(8) },
    { sub: "calculo", ci: "4-0158-0671", baseLiters: 100, adjustment: 0, liters: 100, period: currentMonth(), status: "Aprobado", createdAt: dateOffset(8) },
    { sub: "calculo", ci: "2-0310-0425", baseLiters: 65, adjustment: 5, liters: 68.25, period: currentMonth(), status: "Aprobado", createdAt: dateOffset(7) },
    { sub: "calculo", ci: "8-0205-0954", baseLiters: 70, adjustment: 0, liters: 70, period: currentMonth(), status: "Pendiente", createdAt: dateOffset(2) },
    { sub: "calculo", ci: "1-0419-0732", baseLiters: 75, adjustment: 0, liters: 75, period: currentMonth(), status: "Aprobado", createdAt: dateOffset(1) }
  ],
  deliveries: [
    { sub: "registro", ci: "5-0291-0842", beneficiary: "María Fernanda Rojas", station: "Estación Central", liters: 24, fuel: "Gasolina", operator: "Operador 01", createdAt: dateOffset(1) },
    { sub: "registro", ci: "4-0158-0671", beneficiary: "José Luis Mendoza", station: "Servicio León", liters: 32, fuel: "Diésel", operator: "Operador 02", createdAt: dateOffset(2) },
    { sub: "registro", ci: "2-0310-0425", beneficiary: "Ana Lucía Pérez", station: "Estación Norte", liters: 18, fuel: "Gasolina", operator: "Operador 01", createdAt: dateOffset(3) },
    { sub: "registro", ci: "5-0291-0842", beneficiary: "María Fernanda Rojas", station: "Estación Central", liters: 19, fuel: "Gasolina", operator: "Operador 03", createdAt: dateOffset(5) },
    { sub: "registro", ci: "1-0419-0732", beneficiary: "Rosa Elena López", station: "Servicio Masaya", liters: 21, fuel: "Gasolina", operator: "Operador 02", createdAt: dateOffset(6) }
  ],
  consumption: [
    { sub: "analisis", ci: "5-0291-0842", period: currentMonth(), consumed: 43, monthlyQuota: 80, ia: 53.8, assessment: "Dentro del cupo", createdAt: dateOffset(1) },
    { sub: "analisis", ci: "4-0158-0671", period: currentMonth(), consumed: 32, monthlyQuota: 100, ia: 32, assessment: "Dentro del cupo", createdAt: dateOffset(2) },
    { sub: "analisis", ci: "2-0310-0425", period: currentMonth(), consumed: 18, monthlyQuota: 68.25, ia: 26.4, assessment: "Dentro del cupo", createdAt: dateOffset(3) }
  ],
  oversight: [
    { sub: "territorial", region: "León", site: "Estación Servicio León", visitDate: dateOffset(3), findings: "Documentación de entregas revisada.", inspector: "Equipo territorial", status: "Completado", createdAt: dateOffset(3) },
    { sub: "auditoria", area: "Registro de entregas", reference: "AUD-2025-014", auditDate: dateOffset(1), result: "Observación", notes: "Verificar cierre de registros del turno.", status: "En curso", createdAt: dateOffset(1) }
  ],
  irregularities: [
    { sub: "alertas", category: "Datos inconsistentes", ci: "8-0205-0954", detail: "Beneficiario en revisión con cupo pendiente.", priority: "Media", status: "Abierta", createdAt: dateOffset(1) },
    { sub: "anomalias", category: "Consumo atípico", ci: "4-0158-0671", evidence: "Revisión manual solicitada para el periodo.", priority: "Baja", status: "En revisión", createdAt: dateOffset(4) },
    { sub: "casos", caseId: "CAS-0042", ci: "8-0205-0954", assignedTo: "Unidad de control", actionTaken: "Verificar elegibilidad antes de aprobar el cupo.", status: "Abierto", createdAt: dateOffset(1) }
  ],
  reports: [],
  targeting: []
});

function loadData() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return makeSeedData();
  try {
    const saved = JSON.parse(raw);
    const seed = makeSeedData();
    Object.keys(seed).forEach((key) => {
      if (!Array.isArray(saved[key])) throw new Error("Formato de datos local inválido.");
    });
    return saved;
  } catch (error) {
    console.error("No se pudieron leer los datos guardados.", error);
    return makeSeedData();
  }
}

let data = loadData();
let activeModule = "inicio";
let activeSub = "";
let searchTerm = "";
let selectedFilter = "";

function persist() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    return true;
  } catch (error) {
    console.error("No se pudieron guardar los datos en este navegador.", error);
    showToast("No se pudieron guardar los cambios. Revisa el almacenamiento del navegador.", "error");
    return false;
  }
}

function showToast(message, kind = "success") {
  const region = $("#toast-region");
  if (!region) return;
  const toast = document.createElement("div");
  toast.className = `toast toast-${kind}`;
  toast.textContent = message;
  region.appendChild(toast);
  window.setTimeout(() => toast.remove(), 4200);
}

function escapeHTML(value) {
  return String(value == null ? "" : value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

function getModule(id) {
  return modules.find((item) => item.id === id);
}

function getSub(moduleId, subId) {
  const module = getModule(moduleId);
  return module && module.subs.find((item) => item.id === subId);
}

function recordsFor(moduleId, subId) {
  const buckets = {
    beneficiarios: "beneficiaries", cupos: "quotas", entregas: "deliveries", consumo: "consumption",
    fiscalizacion: "oversight", irregularidades: "irregularities", reportes: "reports", focalizacion: "targeting"
  };
  return data[buckets[moduleId]].filter((item) => !subId || item.sub === subId);
}

function initNavigation() {
  const nav = $("#primary-nav");
  let group = "";
  nav.innerHTML = modules.map((module) => {
    const heading = module.group !== group ? `<div class="nav-group-label">${escapeHTML(module.group)}</div>` : "";
    group = module.group;
    return `${heading}<button type="button" class="nav-link" data-nav="${module.id}"><span class="nav-icon">${module.icon}</span><span>${escapeHTML(module.label)}</span>${module.id === "irregularidades" ? '<span class="nav-count"></span>' : ""}</button>`;
  }).join("");
}

function setRoute(moduleId, subId) {
  const module = getModule(moduleId);
  if (!module) {
    activeModule = "inicio";
    activeSub = "";
  } else {
    activeModule = moduleId;
    activeSub = getSub(moduleId, subId) ? subId : module.subs[0].id;
  }
  searchTerm = "";
  selectedFilter = "";
  const route = activeModule === "inicio" ? "#inicio" : `#${activeModule}/${activeSub}`;
  if (location.hash !== route) history.pushState({}, "", route);
  closeSidebar();
  render();
}

function render() {
  const page = $("#page-container");
  $$(".nav-link[data-nav]", $("#primary-nav")).forEach((button) => {
    button.classList.toggle("active", button.dataset.nav === activeModule);
  });
  const alertCount = data.irregularities.filter((item) => ["Abierta", "Abierto", "En revisión", "En investigación"].includes(item.status)).length;
  const alertBadge = $(".nav-link[data-nav='irregularidades'] .nav-count");
  if (alertBadge) {
    alertBadge.textContent = alertCount;
    alertBadge.hidden = alertCount === 0;
  }
  $("#breadcrumb-current").textContent = activeModule === "inicio"
    ? "Resumen"
    : `${getModule(activeModule).label} / ${getSub(activeModule, activeSub).title}`;
  $("#today-label").textContent = new Intl.DateTimeFormat("es", { weekday: "short", day: "numeric", month: "short", year: "numeric" }).format(new Date());
  if (activeModule === "inicio") page.innerHTML = renderDashboard();
  else page.innerHTML = renderModule(activeModule, activeSub);
  bindPageEvents();
}

function renderDashboard() {
  const beneficiaries = data.beneficiaries.filter((item) => item.sub === "registro");
  const active = beneficiaries.filter((item) => item.state === "Activo").length;
  const review = beneficiaries.filter((item) => item.state === "En revisión").length;
  const suspended = beneficiaries.filter((item) => item.state === "Suspendido").length;
  const totalBeneficiaries = beneficiaries.length || 1;
  const activePercent = active / totalBeneficiaries * 100;
  const reviewPercent = review / totalBeneficiaries * 100;
  const approvedLiters = data.quotas.filter((item) => item.status === "Aprobado" && item.period === currentMonth()).reduce((sum, item) => sum + Number(item.liters || 0), 0);
  const monthDeliveries = data.deliveries.filter((item) => item.sub === "registro" && String(item.createdAt || "").slice(0, 7) === currentMonth());
  const delivered = monthDeliveries.reduce((sum, item) => sum + Number(item.liters || 0), 0);
  const alerts = data.irregularities.filter((item) => ["Abierta", "Abierto", "En revisión", "En investigación"].includes(item.status)).length;
  const weekly = Array.from({ length: 7 }, (_, index) => {
    const date = dateOffset(6 - index);
    return { date, liters: data.deliveries.filter((item) => item.sub === "registro" && item.createdAt === date).reduce((sum, item) => sum + Number(item.liters || 0), 0) };
  });
  const maxLiters = Math.max(...weekly.map((item) => item.liters), 1);
  const recent = data.deliveries.filter((item) => item.sub === "registro").sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt))).slice(0, 4);
  const alertRows = data.irregularities.filter((item) => ["Abierta", "Abierto", "En revisión", "En investigación"].includes(item.status)).slice(0, 3);
  return `
    <div class="page-heading dashboard-heading">
      <div><div class="eyebrow"><span class="eyebrow-dot"></span> PANEL DE CONTROL</div><h1>Buenos días, Administrador</h1><p>Resumen operativo del programa de subsidio a combustibles.</p></div>
      <button class="button button-primary" type="button" data-nav="entregas"><span class="button-plus">＋</span> Registrar entrega</button>
    </div>
    <div class="metric-grid">
      ${metricCard("Beneficiarios activos", active, "en el padrón registrado", "◉", "green", `${beneficiaries.length} registrados`)}
      ${metricCard("Cupo aprobado", `${formatNumber(approvedLiters)} <small>L</small>`, "asignado en el periodo actual", "▤", "blue", `${data.quotas.filter((item) => item.status === "Aprobado").length} asignaciones`)}
      ${metricCard("Combustible entregado", `${formatNumber(delivered)} <small>L</small>`, "entregas registradas este mes", "⇄", "orange", `${monthDeliveries.length} transacciones`)}
      ${metricCard("Alertas por revisar", alerts, "requieren seguimiento", "⚑", "red", alerts ? "Atención pendiente" : "Sin pendientes")}
    </div>
    <div class="dashboard-grid">
      <section class="panel chart-panel">
        <div class="panel-heading"><div><h2>Volumen de entregas</h2><p>Litros registrados · últimos 7 días</p></div><span class="panel-period">ÚLTIMOS 7 DÍAS⌄</span></div>
        <div class="chart-summary"><strong>${formatNumber(weekly.reduce((sum, day) => sum + day.liters, 0))} <small>L</small></strong><span>volumen registrado</span></div>
        <div class="bar-chart" aria-label="Gráfico de litros entregados durante los últimos siete días">
          ${weekly.map((day) => `<div class="bar-column"><span class="bar-value">${day.liters ? formatNumber(day.liters) : ""}</span><div class="bar-track"><span class="bar-fill" style="height:${Math.max(day.liters / maxLiters * 100, day.liters ? 8 : 0)}%"></span></div><span class="bar-label">${new Intl.DateTimeFormat("es", { weekday: "short" }).format(new Date(`${day.date}T12:00:00`)).replace(".", "")}</span></div>`).join("")}
        </div>
      </section>
      <section class="panel distribution-panel">
        <div class="panel-heading"><div><h2>Estado del programa</h2><p>Distribución de registros</p></div><span class="panel-icon">◒</span></div>
        <div class="donut-wrap"><div class="donut" style="background:conic-gradient(#4e9667 0 ${activePercent}%,#e8b26a ${activePercent}% ${activePercent + reviewPercent}%,#dfe5e0 ${activePercent + reviewPercent}% 100%)"><div class="donut-center"><strong>${beneficiaries.length}</strong><span>beneficiarios</span></div></div></div>
        <div class="legend-row"><span><i class="legend-dot green-dot"></i> Activos</span><strong>${active}</strong></div>
        <div class="legend-row"><span><i class="legend-dot amber-dot"></i> En revisión</span><strong>${review}</strong></div>
        <div class="legend-row"><span><i class="legend-dot grey-dot"></i> Suspendidos</span><strong>${suspended}</strong></div>
      </section>
      <section class="panel recent-panel">
        <div class="panel-heading"><div><h2>Entregas recientes</h2><p>Últimos movimientos registrados</p></div><button class="text-button" type="button" data-nav="entregas">Ver todas <span>→</span></button></div>
        ${recent.length ? `<div class="compact-table-wrap"><table class="compact-table"><thead><tr><th>BENEFICIARIO</th><th>ESTACIÓN</th><th>VOLUMEN</th><th>FECHA</th></tr></thead><tbody>${recent.map((record) => `<tr><td><strong>${escapeHTML(record.beneficiary || findBeneficiary(record.ci)?.name || "—")}</strong><small>${escapeHTML(record.ci)}</small></td><td>${escapeHTML(record.station)}</td><td><strong>${formatNumber(record.liters)} L</strong></td><td>${formatDate(record.createdAt)}</td></tr>`).join("")}</tbody></table></div>` : emptyState("Aún no hay entregas registradas.")}
      </section>
      <section class="panel alerts-panel">
        <div class="panel-heading"><div><h2>Seguimiento prioritario</h2><p>Alertas y observaciones abiertas</p></div><button class="text-button" type="button" data-nav="irregularidades">Ver módulo <span>→</span></button></div>
        ${alertRows.length ? `<div class="alert-list">${alertRows.map((alert) => `<div class="alert-row"><span class="alert-symbol ${String(alert.priority).toLowerCase()}">!</span><div><strong>${escapeHTML(alert.category || alert.caseId || "Caso abierto")}</strong><p>${escapeHTML(alert.detail || alert.evidence || alert.actionTaken || alert.ci || "Pendiente de revisión")}</p></div><span class="priority-label">${escapeHTML(alert.priority || "Caso")}</span></div>`).join("")}</div>` : emptyState("No hay alertas pendientes.")}
      </section>
    </div>
    <div class="dashboard-note"><span class="note-icon">i</span><span>Vista de demostración. Las reglas de asignación dependen de la normativa vigente; los cálculos se basan en los valores introducidos.</span></div>
  `;
}

function metricCard(title, value, caption, icon, color, foot) {
  return `<article class="metric-card"><div class="metric-top"><span>${escapeHTML(title)}</span><span class="metric-icon ${color}">${icon}</span></div><div class="metric-value">${value}</div><div class="metric-caption">${escapeHTML(caption)}</div><div class="metric-foot"><span class="foot-indicator ${color}"></span>${escapeHTML(foot)}</div></article>`;
}

function renderModule(moduleId, subId) {
  const module = getModule(moduleId);
  const sub = getSub(moduleId, subId);
  const records = recordsFor(moduleId, subId);
  const filterKey = getFilterKey(records);
  const filtered = records.filter((record) => (!searchTerm || Object.values(record).some((value) => String(value).toLowerCase().includes(searchTerm.toLowerCase()))) && (!selectedFilter || String(record[filterKey]) === selectedFilter));
  return `
    <div class="page-heading">
      <div><div class="eyebrow"><span class="eyebrow-dot"></span>${escapeHTML(module.label.toUpperCase())}</div><h1>${escapeHTML(module.label)}</h1><p>Administra y consulta los procesos de ${escapeHTML(module.label.toLowerCase())}.</p></div>
      <div class="heading-actions"><button class="button button-outline" id="export-csv" type="button">↓ <span>Exportar CSV</span></button><button class="button button-outline print-button" id="print-page" type="button">⎙ <span>Imprimir</span></button><button class="button button-primary" id="add-record" type="button"><span class="button-plus">＋</span> ${moduleId === "reportes" ? "Generar reporte" : "Nuevo registro"}</button></div>
    </div>
    <div class="subnav" role="tablist" aria-label="Submódulos de ${escapeHTML(module.label)}">
      ${module.subs.map((item) => `<button type="button" role="tab" aria-selected="${item.id === subId}" class="subnav-item ${item.id === subId ? "selected" : ""}" data-sub="${item.id}">${escapeHTML(item.title)}</button>`).join("")}
    </div>
    <section class="panel module-panel">
      <div class="module-intro"><div><h2>${escapeHTML(sub.title)}</h2><p>${escapeHTML(sub.description)}</p></div><span class="record-count">${records.length} ${records.length === 1 ? "registro" : "registros"}</span></div>
      <div class="table-toolbar"><label class="search-box"><span>⌕</span><input id="table-search" type="search" placeholder="Buscar por nombre, documento o ubicación..." value="${escapeHTML(searchTerm)}" aria-label="Buscar registros"></label><label class="filter-select"><span>Filtrar</span><select id="table-filter" aria-label="Filtrar por estado"><option value="">Todos</option>${filterOptions(records, filterKey).map((value) => `<option value="${escapeHTML(value)}" ${value === selectedFilter ? "selected" : ""}>${escapeHTML(value)}</option>`).join("")}</select></label></div>
      ${filtered.length ? renderTable(sub, filtered, moduleId, records) : `<div class="empty-state"><span class="empty-icon">${searchTerm ? "⌕" : "＋"}</span><strong>${searchTerm ? "Sin resultados" : "Aún no hay registros"}</strong><p>${searchTerm ? "Prueba con otros términos de búsqueda." : "Agrega un registro para comenzar a usar este submódulo."}</p>${!searchTerm ? '<button class="button button-outline" type="button" id="empty-add">＋ Agregar registro</button>' : ""}</div>`}
      <div class="table-footer"><span>Mostrando <strong>${filtered.length}</strong> de <strong>${records.length}</strong> registros</span><span class="local-save-label"><i></i> Guardado en este dispositivo</span></div>
    </section>
    ${moduleId === "consumo" && subId === "analisis" ? '<div class="formula-note"><span class="note-icon">∑</span><span><strong>Fórmula de referencia:</strong> IA = (CA / CM) × 100. Un resultado mayor a 100% indica que el consumo supera el cupo ingresado.</span></div>' : ""}
    ${moduleId === "beneficiarios" && subId === "socioeconomico" || moduleId === "focalizacion" && subId !== "cupo" ? '<div class="formula-note"><span class="note-icon">∑</span><span><strong>Índice de vulnerabilidad (IV):</strong> (0.4 × IPC) + (0.3 × P) + (0.3 × NV). Los valores se interpretan en escala 0–100 y la clasificación es orientativa.</span></div>' : ""}
  `;
}

function renderTable(sub, records, moduleId, allRecords) {
  return `<div class="table-scroll"><table class="data-table"><thead><tr>${sub.columns.map(([, label]) => `<th>${escapeHTML(label)}</th>`).join("")}<th class="actions-heading">ACCIÓN</th></tr></thead><tbody>
    ${records.map((record) => `<tr>${sub.columns.map(([key]) => `<td>${renderCell(key, record[key], record)}</td>`).join("")}<td>${renderAction(record, moduleId, allRecords.indexOf(record))}</td></tr>`).join("")}
  </tbody></table></div>`;
}

function getFilterKey(records) {
  const preferred = ["status", "state", "priority", "validation", "classification", "result", "assessment"];
  return preferred.find((key) => records.some((record) => record[key])) || "";
}

function filterOptions(records, key) {
  if (!key) return [];
  return [...new Set(records.map((record) => record[key]).filter(Boolean))].sort((a, b) => String(a).localeCompare(String(b), "es"));
}

function renderCell(key, value, record) {
  if (key === "name" || key === "beneficiary") return `<strong>${escapeHTML(value || findBeneficiary(record.ci)?.name || "—")}</strong>`;
  if (key === "state" || key === "status" || key === "validation" || key === "classification" || key === "assessment" || key === "result" || key === "priority") {
    const val = value || "—";
    const tone = /activo|aprobado|completado|conforme|dentro|elegible/i.test(val) ? "positive" : /rechaz|suspend|alta|no conform|excede/i.test(val) ? "negative" : /pendiente|revisi|observaci|media|abiert|curso/i.test(val) ? "warning" : "neutral";
    return `<span class="status-pill ${tone}"><i></i>${escapeHTML(val)}</span>`;
  }
  if (key === "ci") return `<span class="document-cell">${escapeHTML(value || "—")}</span>`;
  if (key === "iv" || key === "ia") return value == null ? "—" : `<strong>${formatNumber(value)}${key === "ia" ? "%" : ""}</strong>`;
  if (["liters", "baseLiters", "consumed", "monthlyQuota"].includes(key)) return value == null ? "—" : `${formatNumber(value)} <span class="muted-unit">L</span>`;
  if (key === "budget") return value ? formatNumber(value) : "—";
  if (key === "createdAt" || key === "visitDate" || key === "auditDate" || key === "dueDate" || key === "effectiveDate") return formatDate(value);
  if (key === "detail" || key === "evidence" || key === "findings" || key === "actionTaken" || key === "summary") return `<span class="truncate-cell" title="${escapeHTML(value || "")}">${escapeHTML(value || "—")}</span>`;
  return escapeHTML(value || "—");
}

function renderAction(record, moduleId, index) {
  if (moduleId === "cupos" && record.sub === "calculo" && record.status === "Pendiente") return `<button type="button" class="row-action" data-action="approve" data-index="${index}" title="Aprobar cupo">Aprobar →</button>`;
  if (moduleId === "irregularidades" && ["alertas", "anomalias", "casos"].includes(record.sub) && !["Resuelto", "Cerrado"].includes(record.status)) return `<button type="button" class="row-action" data-action="resolve" data-index="${index}" title="Marcar como resuelto">Resolver ✓</button>`;
  if (moduleId === "fiscalizacion" && (record.status || record.state) !== "Completado") return `<button type="button" class="row-action" data-action="complete" data-index="${index}" title="Completar seguimiento">Completar ✓</button>`;
  return `<button type="button" class="row-action row-action-muted" data-action="view" data-index="${index}" title="Ver registro">Ver ↗</button>`;
}

function fieldMarkup(field, index) {
  const [name, label, type, required, options, min, max] = field;
  const value = type === "month" ? currentMonth() : type === "date" ? todayISO() : "";
  const attrs = `${required ? "required" : ""}${min != null ? ` min="${min}"` : ""}${max != null ? ` max="${max}"` : ""}${type === "number" ? ' step="any"' : ""}`;
  if (type === "select") return `<label class="form-field"><span>${escapeHTML(label)}${required ? '<i class="required-star">*</i>' : ""}</span><select name="${escapeHTML(name)}" ${required ? "required" : ""}><option value="">Selecciona una opción</option>${options.map((option) => `<option>${escapeHTML(option)}</option>`).join("")}</select></label>`;
  if (type === "textarea") return `<label class="form-field form-field-wide"><span>${escapeHTML(label)}${required ? '<i class="required-star">*</i>' : ""}</span><textarea name="${escapeHTML(name)}" rows="3" ${required ? "required" : ""} placeholder="Escribe los detalles..."></textarea></label>`;
  return `<label class="form-field"><span>${escapeHTML(label)}${required ? '<i class="required-star">*</i>' : ""}</span><input type="${type}" name="${escapeHTML(name)}" ${attrs} ${value ? `value="${value}"` : ""} placeholder="${type === "month" ? "" : "Ingresa " + escapeHTML(label.toLowerCase())}"></label>`;
}

function openRecordModal() {
  const module = getModule(activeModule);
  const sub = getSub(activeModule, activeSub);
  if (!module || !sub) return;
  const root = $("#modal-root");
  root.innerHTML = `<div class="modal-backdrop" data-close-modal><section class="modal-card" role="dialog" aria-modal="true" aria-labelledby="modal-title"><div class="modal-heading"><div><div class="eyebrow"><span class="eyebrow-dot"></span>${escapeHTML(module.label.toUpperCase())}</div><h2 id="modal-title">${module.id === "reportes" ? "Generar reporte" : "Nuevo registro"}</h2><p>${escapeHTML(sub.title)}</p></div><button class="icon-button modal-close" type="button" aria-label="Cerrar" data-close-modal>×</button></div><form id="record-form" data-module="${module.id}" data-sub="${sub.id}"><div class="form-grid">${sub.fields.map(fieldMarkup).join("")}</div>${modalHint(module.id, sub.id)}<div class="modal-actions"><button class="button button-outline" type="button" data-close-modal>Cancelar</button><button class="button button-primary" type="submit">${module.id === "reportes" ? "Generar y guardar" : "Guardar registro"} <span>→</span></button></div></form></section></div>`;
  const firstInput = $("#record-form input, #record-form select, #record-form textarea");
  if (firstInput) firstInput.focus();
}

function modalHint(moduleId, subId) {
  if (moduleId === "cupos" && subId === "calculo") return '<div class="inline-hint">Cupo final = cupo base × (1 + ajuste / 100). La asignación queda pendiente de aprobación.</div>';
  if (moduleId === "beneficiarios" && subId === "socioeconomico" || moduleId === "focalizacion" && ["actualizacion", "clasificacion"].includes(subId)) return '<div class="inline-hint">El índice se calcula al guardar con IV = 0.4 × IPC + 0.3 × P + 0.3 × NV. Escala: 0–100.</div>';
  if (moduleId === "entregas" && subId === "registro") return '<div class="inline-hint">Solo se registra una entrega si existe un beneficiario activo y un cupo aprobado con saldo disponible.</div>';
  return "";
}

function findBeneficiary(ci) {
  return data.beneficiaries.find((item) => item.sub === "registro" && normalize(item.ci) === normalize(ci));
}

function normalize(value) {
  return String(value || "").trim().toLowerCase();
}

function calculateVulnerability(record) {
  return Math.round((0.4 * Number(record.ipc) + 0.3 * Number(record.poverty) + 0.3 * Number(record.nv)) * 10) / 10;
}

function classifyVulnerability(iv) {
  return iv >= 70 ? "Alta" : iv >= 40 ? "Media" : "Baja";
}

function approvedQuotaFor(ci, period) {
  const quotas = data.quotas.filter((item) => normalize(item.ci) === normalize(ci) && item.status === "Aprobado" && (!period || item.period === period));
  return quotas.sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)))[0];
}

function deliveredLiters(ci, period) {
  return data.deliveries.filter((item) => normalize(item.ci) === normalize(ci) && (!period || String(item.createdAt).slice(0, 7) === period)).reduce((sum, item) => sum + Number(item.liters || 0), 0);
}

function saveRecord(form) {
  const moduleId = form.dataset.module;
  const subId = form.dataset.sub;
  const module = getModule(moduleId);
  const formData = new FormData(form);
  const record = Object.fromEntries(formData.entries());
  record.sub = subId;
  record.createdAt = todayISO();
  for (const [key, value] of Object.entries(record)) {
    if (["liters", "baseLiters", "adjustment", "consumed", "monthlyQuota", "ipc", "poverty", "nv", "household", "budget"].includes(key) && value !== "") record[key] = Number(value);
  }

  if (moduleId === "beneficiarios") {
    if (subId === "registro") {
      if (findBeneficiary(record.ci)) return showToast("Ya existe un beneficiario con ese documento.", "error");
      data.beneficiaries.push(record);
    } else if (subId === "vehiculos") {
      if (!findBeneficiary(record.ci)) return showToast("No se encontró un beneficiario con ese documento.", "error");
      data.beneficiaries.push(record);
    } else {
      if (!findBeneficiary(record.ci)) return showToast("Registra primero a la persona beneficiaria.", "error");
      record.iv = calculateVulnerability(record);
      record.classification = classifyVulnerability(record.iv);
      data.beneficiaries.push(record);
      const profile = findBeneficiary(record.ci);
      Object.assign(profile, { ipc: record.ipc, poverty: record.poverty, nv: record.nv, iv: record.iv, classification: record.classification });
    }
  } else if (moduleId === "cupos") {
    if (subId === "calculo") {
      if (!findBeneficiary(record.ci)) return showToast("No se encontró al beneficiario. Regístralo antes de asignar un cupo.", "error");
      record.liters = Math.round(record.baseLiters * (1 + Number(record.adjustment || 0) / 100) * 100) / 100;
      record.status = "Pendiente";
      if (record.liters <= 0) return showToast("El cupo calculado debe ser mayor que cero.", "error");
      data.quotas.push(record);
    } else if (subId === "aprobacion") {
      if (!findBeneficiary(record.ci)) return showToast("No se encontró al beneficiario con ese documento.", "error");
      record.status = record.decision;
      record.sub = "aprobacion";
      data.quotas.push(record);
    } else data.quotas.push(record);
  } else if (moduleId === "entregas") {
    if (subId === "validacion") {
      const beneficiary = findBeneficiary(record.ci);
      const quota = approvedQuotaFor(record.ci, currentMonth());
      const remaining = quota ? Number(quota.liters) - deliveredLiters(record.ci, currentMonth()) : 0;
      record.beneficiary = beneficiary ? beneficiary.name : "No encontrado";
      record.validation = !beneficiary ? "No registrado" : beneficiary.state !== "Activo" ? "No elegible" : !quota ? "Sin cupo aprobado" : remaining > 0 ? `Válido · saldo ${formatNumber(remaining)} L` : "Cupo agotado";
      data.deliveries.push(record);
    } else if (subId === "registro") {
      const beneficiary = findBeneficiary(record.ci);
      if (!beneficiary) return showToast("No se encontró al beneficiario.", "error");
      if (beneficiary.state !== "Activo") return showToast("El beneficiario no está activo; no se puede registrar la entrega.", "error");
      const quota = approvedQuotaFor(record.ci, currentMonth());
      if (!quota) return showToast("No existe un cupo aprobado para el periodo actual.", "error");
      const remaining = Number(quota.liters) - deliveredLiters(record.ci, currentMonth());
      if (record.liters > remaining) return showToast(`La entrega supera el saldo disponible de ${formatNumber(Math.max(remaining, 0))} L.`, "error");
      record.beneficiary = beneficiary.name;
      data.deliveries.push(record);
    } else {
      record.summary = `Cupos: ${data.quotas.length} · Entregas: ${data.deliveries.length} · Volumen: ${formatNumber(data.deliveries.reduce((sum, item) => sum + Number(item.liters || 0), 0))} L`;
      data.deliveries.push(record);
    }
  } else if (moduleId === "consumo") {
    if (subId === "consulta") {
      const matched = data.deliveries.filter((item) => (!record.ci || normalize(item.ci) === normalize(record.ci)) && (!record.period || String(item.createdAt).slice(0, 7) === record.period));
      record.summary = `${matched.length} entregas · ${formatNumber(matched.reduce((sum, item) => sum + Number(item.liters || 0), 0))} L`;
    } else {
      if (Number(record.monthlyQuota) <= 0) return showToast("El cupo mensual debe ser mayor que cero.", "error");
      record.ia = Math.round(Number(record.consumed) / Number(record.monthlyQuota) * 1000) / 10;
      record.assessment = record.ia > 100 ? "Supera el cupo" : "Dentro del cupo";
    }
    data.consumption.push(record);
  } else if (moduleId === "fiscalizacion") {
    if (subId === "territorial") record.status = "Pendiente";
    if (subId === "auditoria") record.status = record.result === "Conforme" ? "Completado" : "En curso";
    data.oversight.push(record);
  } else if (moduleId === "irregularidades") {
    if (subId === "alertas" || subId === "anomalias") record.status = subId === "alertas" ? "Abierta" : "En revisión";
    data.irregularities.push(record);
  } else if (moduleId === "reportes") {
    const beneficiaries = data.beneficiaries.filter((item) => item.sub === "registro");
    const monthDeliveries = data.deliveries.filter((item) => item.sub === "registro" && (!record.period || String(item.createdAt).slice(0, 7) === record.period));
    const volume = monthDeliveries.reduce((sum, item) => sum + Number(item.liters || 0), 0);
    record.summary = `${data.quotas.filter((item) => item.status === "Aprobado").length} cupos aprobados · ${monthDeliveries.length} entregas · ${formatNumber(volume)} L`;
    record.beneficiaries = beneficiaries.length;
    record.deliveries = monthDeliveries.length;
    record.liters = Math.round(volume * 100) / 100;
    record.alerts = data.irregularities.filter((item) => ["Abierta", "Abierto", "En revisión", "En investigación"].includes(item.status)).length;
    data.reports.push(record);
  } else if (moduleId === "focalizacion") {
    if (!findBeneficiary(record.ci)) return showToast("No se encontró al beneficiario con ese documento.", "error");
    if (subId === "actualizacion" || subId === "clasificacion") {
      record.iv = calculateVulnerability(record);
      record.classification = classifyVulnerability(record.iv);
      const profile = findBeneficiary(record.ci);
      Object.assign(profile, { ipc: record.ipc, poverty: record.poverty, nv: record.nv, iv: record.iv, classification: record.classification });
      if (record.phone) profile.phone = record.phone;
      data.targeting.push(record);
    } else {
      data.quotas.push({ ...record, sub: "calculo", baseLiters: record.liters, adjustment: 0, status: "Aprobado" });
      data.targeting.push(record);
    }
  }

  if (persist()) {
    closeModal();
    render();
    showToast(moduleId === "reportes" ? "Reporte generado y guardado." : "Registro guardado correctamente.");
  }
}

function renderActionResult(moduleId, subId, index, action) {
  const list = recordsFor(moduleId, subId);
  const record = list[index];
  if (!record) return;
  if (action === "view") {
    const values = Object.entries(record).filter(([key]) => key !== "sub").map(([key, value]) => `<div><span>${escapeHTML(labelFor(key))}</span><strong>${escapeHTML(value)}</strong></div>`).join("");
    $("#modal-root").innerHTML = `<div class="modal-backdrop" data-close-modal><section class="modal-card detail-modal" role="dialog" aria-modal="true" aria-labelledby="detail-title"><div class="modal-heading"><div><div class="eyebrow"><span class="eyebrow-dot"></span>DETALLE DEL REGISTRO</div><h2 id="detail-title">${escapeHTML(record.name || record.caseId || record.category || record.ci || "Registro")}</h2></div><button class="icon-button modal-close" type="button" aria-label="Cerrar" data-close-modal>×</button></div><div class="detail-list">${values}</div><div class="modal-actions"><button class="button button-primary" type="button" data-close-modal>Cerrar</button></div></section></div>`;
    return;
  }
  if (action === "approve") record.status = "Aprobado";
  if (action === "resolve") record.status = "Resuelto";
  if (action === "complete") {
    if (record.sub === "institucional") record.state = "Completado";
    else record.status = "Completado";
  }
  if (persist()) {
    render();
    showToast(action === "approve" ? "Cupo aprobado." : "Seguimiento actualizado.");
  }
}

function labelFor(key) {
  const labels = { ci: "Documento", sub: "Submódulo", createdAt: "Fecha de registro", status: "Estado", liters: "Litros", baseLiters: "Cupo base", adjustment: "Ajuste (%)", ipc: "IPC", poverty: "Pobreza · P", nv: "Necesidad · NV", ia: "Índice de aprovechamiento (%)", iv: "Índice de vulnerabilidad", phone: "Teléfono", name: "Nombre", region: "Ubicación", station: "Estación", beneficiary: "Beneficiario", fuel: "Combustible", operator: "Operador", period: "Periodo", classification: "Clasificación" };
  return labels[key] || key.replace(/([A-Z])/g, " $1").replace(/^./, (letter) => letter.toUpperCase());
}

function bindPageEvents() {
  const addButton = $("#add-record");
  if (addButton) addButton.addEventListener("click", openRecordModal);
  const emptyAdd = $("#empty-add");
  if (emptyAdd) emptyAdd.addEventListener("click", openRecordModal);
  const exportButton = $("#export-csv");
  if (exportButton) exportButton.addEventListener("click", exportCSV);
  const printButton = $("#print-page");
  if (printButton) printButton.addEventListener("click", () => window.print());
  const search = $("#table-search");
  if (search) search.addEventListener("input", (event) => {
    searchTerm = event.target.value;
    const start = event.target.selectionStart;
    render();
    const next = $("#table-search");
    next.focus();
    next.setSelectionRange(start, start);
  });
  const filter = $("#table-filter");
  if (filter) filter.addEventListener("change", (event) => {
    selectedFilter = event.target.value;
    render();
  });
  $$(".subnav-item").forEach((button) => button.addEventListener("click", () => setRoute(activeModule, button.dataset.sub)));
  $$("[data-action]").forEach((button) => button.addEventListener("click", () => renderActionResult(activeModule, activeSub, Number(button.dataset.index), button.dataset.action)));
}

function exportCSV() {
  const sub = getSub(activeModule, activeSub);
  const records = recordsFor(activeModule, activeSub);
  if (!records.length) return showToast("No hay registros para exportar.", "error");
  const keys = sub.columns.map(([key]) => key);
  const lines = [keys.map(csvEscape).join(","), ...records.map((record) => keys.map((key) => csvEscape(record[key])).join(","))];
  const blob = new Blob(["\ufeff" + lines.join("\r\n")], { type: "text/csv;charset=utf-8" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = `siosc-${activeModule}-${activeSub}-${todayISO()}.csv`;
  link.click();
  URL.revokeObjectURL(link.href);
  showToast(`${records.length} registros exportados.`);
}

function csvEscape(value) {
  return `"${String(value == null ? "" : value).replace(/"/g, '""')}"`;
}

function closeModal() {
  $("#modal-root").innerHTML = "";
}

function closeSidebar() {
  $("#sidebar").classList.remove("sidebar-open");
  $("#sidebar-scrim").classList.remove("visible");
  $("#menu-toggle").setAttribute("aria-expanded", "false");
}

function formatNumber(value) {
  return new Intl.NumberFormat("es", { maximumFractionDigits: 2 }).format(Number(value) || 0);
}

function formatDate(value) {
  if (!value) return "—";
  const date = new Date(`${value}T12:00:00`);
  return Number.isNaN(date.getTime()) ? escapeHTML(value) : new Intl.DateTimeFormat("es", { day: "2-digit", month: "short", year: "numeric" }).format(date);
}

function emptyState(message) {
  return `<div class="small-empty">${escapeHTML(message)}</div>`;
}

document.addEventListener("click", (event) => {
  const navButton = event.target.closest("[data-nav]");
  if (navButton) {
    event.preventDefault();
    setRoute(navButton.dataset.nav, "");
    return;
  }
  if (event.target.closest(".modal-close, .modal-actions [data-close-modal]")) closeModal();
});

document.addEventListener("submit", (event) => {
  if (event.target.id !== "record-form") return;
  event.preventDefault();
  saveRecord(event.target);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeModal();
    closeSidebar();
  }
});

$("#menu-toggle").addEventListener("click", () => {
  const isOpen = $("#sidebar").classList.toggle("sidebar-open");
  $("#sidebar-scrim").classList.toggle("visible", isOpen);
  $("#menu-toggle").setAttribute("aria-expanded", String(isOpen));
});
$("#sidebar-scrim").addEventListener("click", closeSidebar);
$("#clear-data").addEventListener("click", () => {
  const confirmed = window.confirm("¿Restablecer todos los datos de este prototipo a los datos de demostración? Esta acción no se puede deshacer.");
  if (!confirmed) return;
  data = makeSeedData();
  if (persist()) {
    setRoute("inicio", "");
    showToast("Datos de demostración restablecidos.");
  }
});
$("#modal-root").addEventListener("click", (event) => {
  if (event.target.classList.contains("modal-backdrop")) closeModal();
});
window.addEventListener("popstate", () => {
  const [, moduleId, subId] = location.hash.match(/^#([^/]+)\/?(.*)$/) || [];
  activeModule = moduleId === "inicio" || !moduleId ? "inicio" : moduleId;
  activeSub = subId || (getModule(activeModule) && getModule(activeModule).subs[0].id) || "";
  render();
});

initNavigation();
const [, initialModule, initialSub] = location.hash.match(/^#([^/]+)\/?(.*)$/) || [];
if (initialModule && initialModule !== "inicio" && getModule(initialModule)) {
  activeModule = initialModule;
  activeSub = getSub(initialModule, initialSub) ? initialSub : getModule(initialModule).subs[0].id;
}
render();
if (!localStorage.getItem(STORAGE_KEY)) persist();