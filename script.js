// Sistema de autenticación para el creador
const ADMIN_PASSWORD = "*Cesar5665"; // Contraseña personalizada
let isAdminLoggedIn = false;

// Verificar si hay sesión activa al cargar
if (localStorage.getItem('adminLoggedIn') === 'true') {
    isAdminLoggedIn = true;
    updateAdminButton();
    showActionButtons();
}

// Funciones de autenticación
function updateAdminButton() {
    const btn = document.getElementById('adminLoginBtn');
    if (isAdminLoggedIn) {
        btn.textContent = '🔓 Cerrar Sesión';
        btn.classList.add('logged-in');
    } else {
        btn.textContent = '🔐 Acceso Administrador';
        btn.classList.remove('logged-in');
    }
}

function showActionButtons() {
    const actionButtons = document.querySelectorAll('.action-btn');
    actionButtons.forEach(btn => {
        btn.style.display = 'inline-block';
        btn.classList.add('visible');
    });
    
    const actionColumns = document.querySelectorAll('.action-column');
    actionColumns.forEach(col => {
        col.classList.add('visible');
    });
}

function hideActionButtons() {
    const actionButtons = document.querySelectorAll('.action-btn');
    actionButtons.forEach(btn => {
        btn.style.display = 'none';
        btn.classList.remove('visible');
    });
    
    const actionColumns = document.querySelectorAll('.action-column');
    actionColumns.forEach(col => {
        col.classList.remove('visible');
    });
}

// Event listeners para autenticación
document.addEventListener('DOMContentLoaded', function() {
    const adminLoginBtn = document.getElementById('adminLoginBtn');
    const adminLoginModal = document.getElementById('adminLoginModal');
    const closeAdminLogin = document.getElementById('closeAdminLogin');
    const adminLoginForm = document.getElementById('adminLoginForm');
    const footer = document.querySelector('footer');

    // Doble clic en el footer para mostrar/ocultar botón de admin
    footer.addEventListener('dblclick', function() {
        if (adminLoginBtn.style.display === 'none' || adminLoginBtn.style.display === '') {
            adminLoginBtn.style.display = 'inline-block';
        } else {
            adminLoginBtn.style.display = 'none';
        }
    });

    adminLoginBtn.addEventListener('click', function() {
        if (isAdminLoggedIn) {
            // Cerrar sesión
            isAdminLoggedIn = false;
            localStorage.removeItem('adminLoggedIn');
            updateAdminButton();
            hideActionButtons();
            alert('Sesión cerrada');
        } else {
            // Abrir modal de login
            adminLoginModal.style.display = 'flex';
        }
    });

    closeAdminLogin.addEventListener('click', function() {
        adminLoginModal.style.display = 'none';
    });

    adminLoginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const password = document.getElementById('adminPassword').value;
        
        if (password === ADMIN_PASSWORD) {
            isAdminLoggedIn = true;
            localStorage.setItem('adminLoggedIn', 'true');
            updateAdminButton();
            showActionButtons();
            adminLoginModal.style.display = 'none';
            adminLoginForm.reset();
            alert('Acceso concedido. Ahora puedes editar y eliminar registros.');
        } else {
            alert('Contraseña incorrecta');
        }
    });

    // Cerrar modal al hacer clic fuera
    window.addEventListener('click', function(e) {
        if (e.target === adminLoginModal) {
            adminLoginModal.style.display = 'none';
        }
    });
});
const refugiosIniciales = [
    {
        nombre: "Centro de Acopio - UCV",
        ubicacion: "Distrito Capital / Caracas",
        capacidadMaxima: 500,
        ocupacionActual: 320,
        estado: "activo",
        contacto: "0212-555-0101"
    },
    {
        nombre: "Refugio Municipal - Los Salias",
        ubicacion: "Miranda / Los Salias",
        capacidadMaxima: 300,
        ocupacionActual: 280,
        estado: "activo",
        contacto: "0212-555-0102"
    },
    {
        nombre: "Centro de Acopio - UNET",
        ubicacion: "Trujillo / Valera",
        capacidadMaxima: 250,
        ocupacionActual: 250,
        estado: "lleno",
        contacto: "0272-555-0103"
    },
    {
        nombre: "Refugio - Iglesia San José",
        ubicacion: "Carabobo / Valencia",
        capacidadMaxima: 200,
        ocupacionActual: 150,
        estado: "activo",
        contacto: "0241-555-0104"
    },
    {
        nombre: "Centro de Acopio - UCLA",
        ubicacion: "Lara / Barquisimeto",
        capacidadMaxima: 400,
        ocupacionActual: 380,
        estado: "activo",
        contacto: "0251-555-0105"
    },
    {
        nombre: "Refugio Municipal - San Cristóbal",
        ubicacion: "Táchira / San Cristóbal",
        capacidadMaxima: 350,
        ocupacionActual: 350,
        estado: "lleno",
        contacto: "0276-555-0106"
    },
    {
        nombre: "Centro de Acopio - LUZ",
        ubicacion: "Zulia / Maracaibo",
        capacidadMaxima: 600,
        ocupacionActual: 450,
        estado: "activo",
        contacto: "0261-555-0107"
    },
    {
        nombre: "Refugio - Catedral de Mérida",
        ubicacion: "Mérida / Mérida",
        capacidadMaxima: 180,
        ocupacionActual: 120,
        estado: "activo",
        contacto: "0274-555-0108"
    },
    {
        nombre: "Centro de Acopio - UNES",
        ubicacion: "Anzoátegui / Barcelona",
        capacidadMaxima: 300,
        ocupacionActual: 200,
        estado: "activo",
        contacto: "0281-555-0109"
    },
    {
        nombre: "Refugio Municipal - Puerto La Cruz",
        ubicacion: "Anzoátegui / Puerto La Cruz",
        capacidadMaxima: 250,
        ocupacionActual: 240,
        estado: "activo",
        contacto: "0281-555-0110"
    },
    {
        nombre: "Centro de Acopio - UDO",
        ubicacion: "Sucre / Cumaná",
        capacidadMaxima: 350,
        ocupacionActual: 300,
        estado: "activo",
        contacto: "0293-555-0111"
    },
    {
        nombre: "Refugio - Iglesia Santa Rosa",
        ubicacion: "Bolívar / Ciudad Bolívar",
        capacidadMaxima: 200,
        ocupacionActual: 200,
        estado: "lleno",
        contacto: "0285-555-0112"
    },
    {
        nombre: "Centro de Acopio - UNERMB",
        ubicacion: "Monagas / Maturín",
        capacidadMaxima: 280,
        ocupacionActual: 220,
        estado: "activo",
        contacto: "0291-555-0113"
    },
    {
        nombre: "Refugio Municipal - Guanare",
        ubicacion: "Portuguesa / Guanare",
        capacidadMaxima: 150,
        ocupacionActual: 100,
        estado: "activo",
        contacto: "0255-555-0114"
    },
    {
        nombre: "Centro de Acopio - UPEL",
        ubicacion: "Aragua / Maracay",
        capacidadMaxima: 320,
        ocupacionActual: 280,
        estado: "activo",
        contacto: "0244-555-0115"
    }
];

// Datos de ejemplo de voluntarios
const voluntariosIniciales = [
    {
        nombre: "María González",
        telefono: "0414-123-4567",
        especialidad: "medica",
        disponibilidad: "disponible"
    },
    {
        nombre: "Carlos Rodríguez",
        telefono: "0424-234-5678",
        especialidad: "rescate",
        disponibilidad: "disponible"
    },
    {
        nombre: "Ana Martínez",
        telefono: "0412-345-6789",
        especialidad: "cocina",
        disponibilidad: "ocupado"
    },
    {
        nombre: "Pedro Sánchez",
        telefono: "0416-456-7890",
        especialidad: "logistica",
        disponibilidad: "disponible"
    },
    {
        nombre: "Luisa Hernández",
        telefono: "0426-567-8901",
        especialidad: "medica",
        disponibilidad: "ocupado"
    },
    {
        nombre: "Jorge Pérez",
        telefono: "0414-678-9012",
        especialidad: "rescate",
        disponibilidad: "no disponible"
    },
    {
        nombre: "Carmen López",
        telefono: "0424-789-0123",
        especialidad: "cocina",
        disponibilidad: "disponible"
    },
    {
        nombre: "Roberto Díaz",
        telefono: "0412-890-1234",
        especialidad: "logistica",
        disponibilidad: "disponible"
    },
    {
        nombre: "Elena Torres",
        telefono: "0416-901-2345",
        especialidad: "medica",
        disponibilidad: "disponible"
    },
    {
        nombre: "Miguel Castro",
        telefono: "0426-012-3456",
        especialidad: "rescate",
        disponibilidad: "ocupado"
    },
    {
        nombre: "Sofía Ramírez",
        telefono: "0414-234-5678",
        especialidad: "cocina",
        disponibilidad: "disponible"
    },
    {
        nombre: "David Flores",
        telefono: "0424-345-6789",
        especialidad: "logistica",
        disponibilidad: "no disponible"
    },
    {
        nombre: "Isabel Méndez",
        telefono: "0412-456-7890",
        especialidad: "medica",
        disponibilidad: "ocupado"
    },
    {
        nombre: "Antonio Ruiz",
        telefono: "0416-567-8901",
        especialidad: "rescate",
        disponibilidad: "disponible"
    },
    {
        nombre: "Patricia Vargas",
        telefono: "0426-678-9012",
        especialidad: "cocina",
        disponibilidad: "disponible"
    }
];

// Datos de ejemplo de afectados y necesidades
const afectadosIniciales = [
    {
        ubicacion: "Caracas / Petare",
        requerimientos: ["insumos médicos", "agua potable", "alimentos no perecederos"],
        prioridad: "alta"
    },
    {
        ubicacion: "Valencia / Sector Norte",
        requerimientos: ["ropa", "alimentos no perecederos"],
        prioridad: "media"
    },
    {
        ubicacion: "Maracaibo / La Limpia",
        requerimientos: ["agua potable", "insumos médicos", "ropa", "alimentos no perecederos"],
        prioridad: "alta"
    },
    {
        ubicacion: "Barquisimeto / Centro",
        requerimientos: ["alimentos no perecederos"],
        prioridad: "baja"
    },
    {
        ubicacion: "Mérida / Los Andes",
        requerimientos: ["insumos médicos", "agua potable"],
        prioridad: "alta"
    },
    {
        ubicacion: "San Cristóbal / Zona Industrial",
        requerimientos: ["ropa", "alimentos no perecederos", "agua potable"],
        prioridad: "media"
    },
    {
        ubicacion: "Ciudad Bolívar / Orinoco",
        requerimientos: ["insumos médicos"],
        prioridad: "alta"
    },
    {
        ubicacion: "Maturín / Las Delicias",
        requerimientos: ["agua potable", "alimentos no perecederos"],
        prioridad: "media"
    },
    {
        ubicacion: "Barcelona / Lecherías",
        requerimientos: ["ropa", "insumos médicos"],
        prioridad: "baja"
    },
    {
        ubicacion: "Cumaná / Playa Colorada",
        requerimientos: ["agua potable", "alimentos no perecederos", "ropa"],
        prioridad: "alta"
    },
    {
        ubicacion: "Maracay / Las Delicias",
        requerimientos: ["insumos médicos", "agua potable"],
        prioridad: "media"
    },
    {
        ubicacion: "Guanare / Centro",
        requerimientos: ["alimentos no perecederos", "ropa"],
        prioridad: "baja"
    }
];

// Variables globales para datos (cargadas desde localStorage o iniciales)
let refugios = [];
let voluntarios = [];
let afectados = [];

// Variables de filtros
let currentFilter = 'all';
let searchTerm = '';
let currentFilterVol = 'all';
let searchTermVol = '';
let currentFilterAfect = 'all';
let searchTermAfect = '';
let estadoFilter = '';
let insumoFilter = '';
let viewRefugios = 'table';
let viewVoluntarios = 'table';
let viewAfectados = 'table';

// Funciones de localStorage (capa de persistencia actual)
// NOTA: Para integración con API futura, reemplazar estas funciones con llamadas async/await a endpoints REST
// Ejemplo de estructura API:
// const API_BASE_URL = 'https://api.asistev.com/v1';
// async function guardarEnAPI() { await fetch(`${API_BASE_URL}/refugios`, { method: 'POST', body: JSON.stringify(refugios) }); }

function guardarEnLocalStorage() {
    try {
        localStorage.setItem('asisteVE_refugios', JSON.stringify(refugios));
        localStorage.setItem('asisteVE_voluntarios', JSON.stringify(voluntarios));
        localStorage.setItem('asisteVE_afectados', JSON.stringify(afectados));
        
        // Para API futura: agregar sincronización con servidor
        // syncWithServer();
    } catch (error) {
        console.error('Error al guardar en localStorage:', error);
    }
}

function cargarDesdeLocalStorage() {
    try {
        const refugiosGuardados = localStorage.getItem('asisteVE_refugios');
        const voluntariosGuardados = localStorage.getItem('asisteVE_voluntarios');
        const afectadosGuardados = localStorage.getItem('asisteVE_afectados');

        if (refugiosGuardados) {
            refugios = JSON.parse(refugiosGuardados);
        } else {
            refugios = [...refugiosIniciales];
        }

        if (voluntariosGuardados) {
            voluntarios = JSON.parse(voluntariosGuardados);
        } else {
            voluntarios = [...voluntariosIniciales];
        }

        if (afectadosGuardados) {
            afectados = JSON.parse(afectadosGuardados);
        } else {
            afectados = [...afectadosIniciales];
        }
        
        // Para API futura: cargar desde servidor primero, luego usar localStorage como fallback
        // await cargarDesdeAPI();
    } catch (error) {
        console.error('Error al cargar desde localStorage:', error);
        // Fallback a datos iniciales en caso de error
        refugios = [...refugiosIniciales];
        voluntarios = [...voluntariosIniciales];
        afectados = [...afectadosIniciales];
    }
}

function limpiarLocalStorage() {
    try {
        localStorage.removeItem('asisteVE_refugios');
        localStorage.removeItem('asisteVE_voluntarios');
        localStorage.removeItem('asisteVE_afectados');
        location.reload();
    } catch (error) {
        console.error('Error al limpiar localStorage:', error);
    }
}

// Funciones preparadas para API futura (stub functions)
// Estas funciones pueden ser implementadas cuando se tenga un backend

// async function cargarDesdeAPI() {
//     try {
//         const [refugiosRes, voluntariosRes, afectadosRes] = await Promise.all([
//             fetch(`${API_BASE_URL}/refugios`),
//             fetch(`${API_BASE_URL}/voluntarios`),
//             fetch(`${API_BASE_URL}/afectados`)
//         ]);
//         
//         refugios = await refugiosRes.json();
//         voluntarios = await voluntariosRes.json();
//         afectados = await afectadosRes.json();
//     } catch (error) {
//         console.error('Error al cargar desde API, usando localStorage:', error);
//         cargarDesdeLocalStorage();
//     }
// }

// async function agregarRefugioAPI(refugio) {
//     try {
//         const response = await fetch(`${API_BASE_URL}/refugios`, {
//             method: 'POST',
//             headers: { 'Content-Type': 'application/json' },
//             body: JSON.stringify(refugio)
//         });
//         return await response.json();
//     } catch (error) {
//         console.error('Error al agregar refugio via API:', error);
//         throw error;
//     }
// }

// async function agregarVoluntarioAPI(voluntario) {
//     try {
//         const response = await fetch(`${API_BASE_URL}/voluntarios`, {
//             method: 'POST',
//             headers: { 'Content-Type': 'application/json' },
//             body: JSON.stringify(voluntario)
//         });
//         return await response.json();
//     } catch (error) {
//         console.error('Error al agregar voluntario via API:', error);
//         throw error;
//     }
// }

// async function agregarAfectadoAPI(afectado) {
//     try {
//         const response = await fetch(`${API_BASE_URL}/afectados`, {
//             method: 'POST',
//             headers: { 'Content-Type': 'application/json' },
//             body: JSON.stringify(afectado)
//         });
//         return await response.json();
//     } catch (error) {
//         console.error('Error al agregar afectado via API:', error);
//         throw error;
//     }
// }

// async function syncWithServer() {
//     // Función para sincronizar datos locales con el servidor
//     // Útil para modo offline-first
//     try {
//         await Promise.all([
//             fetch(`${API_BASE_URL}/refugios/sync`, { method: 'POST', body: JSON.stringify(refugios) }),
//             fetch(`${API_BASE_URL}/voluntarios/sync`, { method: 'POST', body: JSON.stringify(voluntarios) }),
//             fetch(`${API_BASE_URL}/afectados/sync`, { method: 'POST', body: JSON.stringify(afectados) })
//         ]);
//     } catch (error) {
//         console.error('Error al sincronizar con servidor:', error);
//     }
// }

// Función para actualizar fecha y hora en tiempo real
function actualizarFechaHora() {
    const ahora = new Date();
    const opcionesFecha = { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' };
    const opcionesHora = { hour: '2-digit', minute: '2-digit', second: '2-digit' };
    
    const fechaTexto = ahora.toLocaleDateString('es-ES', opcionesFecha);
    const horaTexto = ahora.toLocaleTimeString('es-ES', opcionesHora);
    const anioActual = ahora.getFullYear();
    
    const fechaElement = document.getElementById('fechaActualizacion');
    if (fechaElement) {
        fechaElement.textContent = `${fechaTexto} - ${horaTexto}`;
    }
    
    const anioElement = document.getElementById('anioCopyright');
    if (anioElement) {
        anioElement.textContent = anioActual;
    }
}

// Función para mostrar notificación de actualización
function mostrarNotificacionActualizacion() {
    // Crear elemento de notificación si no existe
    let notificacion = document.getElementById('notificacionActualizacion');
    if (!notificacion) {
        notificacion = document.createElement('div');
        notificacion.id = 'notificacionActualizacion';
        notificacion.className = 'notificacion-actualizacion';
        document.body.appendChild(notificacion);
    }
    
    // Mostrar notificación
    notificacion.textContent = '📡 Datos actualizados desde otra pestaña';
    notificacion.classList.add('show');
    
    // Ocultar después de 3 segundos
    setTimeout(() => {
        notificacion.classList.remove('show');
    }, 3000);
}

// Función para renderizar la tabla de refugios
function renderRefugios(refugiosToRender) {
    const tbody = document.getElementById('refugiosBody');
    tbody.innerHTML = '';

    if (refugiosToRender.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" style="text-align: center; padding: 30px;">No se encontraron refugios con los criterios de búsqueda.</td></tr>';
        return;
    }

    refugiosToRender.forEach((refugio, index) => {
        const row = document.createElement('tr');
        
        const estadoClass = refugio.estado === 'activo' ? 'estado-activo' : 'estado-lleno';
        const estadoText = refugio.estado === 'activo' ? 'Activo' : 'Lleno';
        
        const ocupacionPorcentaje = Math.round((refugio.ocupacionActual / refugio.capacidadMaxima) * 100);
        
        row.innerHTML = `
            <td><strong>${refugio.nombre}</strong></td>
            <td>${refugio.ubicacion}</td>
            <td>${refugio.capacidadMaxima} personas</td>
            <td>
                ${refugio.ocupacionActual} personas
                <div style="margin-top: 5px; background: #e0e0e0; border-radius: 10px; height: 8px; width: 100px;">
                    <div style="background: ${ocupacionPorcentaje >= 90 ? '#c53030' : ocupacionPorcentaje >= 70 ? '#c05621' : '#2d7a3e'}; border-radius: 10px; height: 100%; width: ${ocupacionPorcentaje}%;"></div>
                </div>
            </td>
            <td><span class="estado-badge ${estadoClass}">${estadoText}</span></td>
            <td><a href="tel:${refugio.contacto}" style="color: #2c5282; text-decoration: none;">${refugio.contacto}</a></td>
            <td class="action-column">
                <button class="action-btn edit" onclick="editRefugio(${index})">✏️ Editar</button>
                <button class="action-btn delete" onclick="deleteRefugio(${index})">🗑️ Eliminar</button>
            </td>
        `;
        
        tbody.appendChild(row);
    });
}

// Función para actualizar estadísticas
function updateStats(refugiosToCount) {
    const totalRefugios = refugiosToCount.length;
    const totalCapacidad = refugiosToCount.reduce((sum, r) => sum + r.capacidadMaxima, 0);
    const totalOcupacion = refugiosToCount.reduce((sum, r) => sum + r.ocupacionActual, 0);
    const disponibilidad = totalCapacidad - totalOcupacion;

    document.getElementById('totalRefugios').textContent = totalRefugios;
    document.getElementById('totalCapacidad').textContent = totalCapacidad;
    document.getElementById('totalOcupacion').textContent = totalOcupacion;
    document.getElementById('disponibilidad').textContent = disponibilidad;
}

// Función para filtrar refugios
function filterRefugios() {
    let filtered = refugios;

    // Aplicar filtro por estado (activo/lleno)
    if (currentFilter !== 'all') {
        filtered = filtered.filter(r => r.estado === currentFilter);
    }

    // Aplicar filtro por Estado geográfico
    if (estadoFilter) {
        filtered = filtered.filter(r => {
            const ubicacionParts = r.ubicacion.split('/');
            const estado = ubicacionParts[0].trim().toLowerCase();
            return estado === estadoFilter.toLowerCase();
        });
    }

    // Aplicar búsqueda
    if (searchTerm) {
        const term = searchTerm.toLowerCase();
        filtered = filtered.filter(r => 
            r.nombre.toLowerCase().includes(term) ||
            r.ubicacion.toLowerCase().includes(term)
        );
    }

    if (viewRefugios === 'table') {
        renderRefugios(filtered);
    } else {
        renderRefugiosCards(filtered);
    }
    updateStats(filtered);
}

// Función para renderizar tarjetas de refugios
function renderRefugiosCards(refugiosToRender) {
    const container = document.getElementById('refugiosCardsContainer');
    container.innerHTML = '';

    if (refugiosToRender.length === 0) {
        container.innerHTML = '<p style="text-align: center; padding: 30px; color: #4a5568;">No se encontraron refugios con los criterios de búsqueda.</p>';
        return;
    }

    refugiosToRender.forEach((refugio, index) => {
        const card = document.createElement('div');
        const estadoClass = refugio.estado === 'activo' ? 'estado-activo' : 'estado-lleno';
        const estadoText = refugio.estado === 'activo' ? 'Activo' : 'Lleno';
        const cardClass = refugio.estado === 'lleno' ? 'card card-refugio card-lleno' : 'card card-refugio';
        
        const ocupacionPorcentaje = Math.round((refugio.ocupacionActual / refugio.capacidadMaxima) * 100);
        const originalIndex = refugios.indexOf(refugio);
        
        card.className = cardClass;
        card.innerHTML = `
            <div class="card-header">
                <div>
                    <div class="card-title">${refugio.nombre}</div>
                    <div class="card-subtitle">${refugio.ubicacion}</div>
                </div>
                <span class="estado-badge ${estadoClass}">${estadoText}</span>
            </div>
            <div class="card-body">
                <div class="card-info">
                    <div class="card-info-item"><strong>Capacidad:</strong> ${refugio.capacidadMaxima} personas</div>
                    <div class="card-info-item"><strong>Ocupación:</strong> ${refugio.ocupacionActual} personas</div>
                </div>
                <div style="margin-top: 10px; background: #e0e0e0; border-radius: 10px; height: 8px; width: 100%;">
                    <div style="background: ${ocupacionPorcentaje >= 90 ? '#c53030' : ocupacionPorcentaje >= 70 ? '#c05621' : '#2d7a3e'}; border-radius: 10px; height: 100%; width: ${ocupacionPorcentaje}%;"></div>
                </div>
            </div>
            <div class="card-footer">
                <a href="tel:${refugio.contacto}" class="card-contact">📞 ${refugio.contacto}</a>
                <div class="card-actions">
                    <button class="action-btn edit" onclick="editRefugio(${originalIndex})">✏️ Editar</button>
                    <button class="action-btn delete" onclick="deleteRefugio(${originalIndex})">🗑️ Eliminar</button>
                </div>
            </div>
        `;
        
        container.appendChild(card);
    });
}

// Función para renderizar la tabla de voluntarios
function renderVoluntarios(voluntariosToRender) {
    const tbody = document.getElementById('voluntariosBody');
    tbody.innerHTML = '';

    if (voluntariosToRender.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" style="text-align: center; padding: 30px;">No se encontraron voluntarios con los criterios de búsqueda.</td></tr>';
        return;
    }

    voluntariosToRender.forEach((voluntario, index) => {
        const row = document.createElement('tr');
        
        const especialidadClass = `especialidad-${voluntario.especialidad}`;
        const especialidadText = voluntario.especialidad.charAt(0).toUpperCase() + voluntario.especialidad.slice(1);
        
        const disponibilidadClass = `disponibilidad-${voluntario.disponibilidad}`;
        const disponibilidadText = voluntario.disponibilidad === 'disponible' ? 'Disponible' : 
                                   voluntario.disponibilidad === 'ocupado' ? 'Ocupado' : 'No Disponible';
        
        row.innerHTML = `
            <td><strong>${voluntario.nombre}</strong></td>
            <td><a href="tel:${voluntario.telefono}" style="color: #2c5282; text-decoration: none;">${voluntario.telefono}</a></td>
            <td><span class="especialidad-badge ${especialidadClass}">${especialidadText}</span></td>
            <td><span class="disponibilidad-badge ${disponibilidadClass}">${disponibilidadText}</span></td>
            <td class="action-column">
                <button class="action-btn edit" onclick="editVoluntario(${index})">✏️ Editar</button>
                <button class="action-btn delete" onclick="deleteVoluntario(${index})">🗑️ Eliminar</button>
            </td>
        `;
        
        tbody.appendChild(row);
    });
}

// Función para filtrar voluntarios
function filterVoluntarios() {
    let filtered = voluntarios;

    // Aplicar filtro por especialidad
    if (currentFilterVol !== 'all') {
        filtered = filtered.filter(v => v.especialidad === currentFilterVol);
    }

    // Aplicar búsqueda
    if (searchTermVol) {
        const term = searchTermVol.toLowerCase();
        filtered = filtered.filter(v => 
            v.nombre.toLowerCase().includes(term)
        );
    }

    if (viewVoluntarios === 'table') {
        renderVoluntarios(filtered);
    } else {
        renderVoluntariosCards(filtered);
    }
}

// Función para renderizar tarjetas de voluntarios
function renderVoluntariosCards(voluntariosToRender) {
    const container = document.getElementById('voluntariosCardsContainer');
    container.innerHTML = '';

    if (voluntariosToRender.length === 0) {
        container.innerHTML = '<p style="text-align: center; padding: 30px; color: #4a5568;">No se encontraron voluntarios con los criterios de búsqueda.</p>';
        return;
    }

    voluntariosToRender.forEach((voluntario, index) => {
        const card = document.createElement('div');
        
        const especialidadClass = `especialidad-${voluntario.especialidad}`;
        const especialidadText = voluntario.especialidad.charAt(0).toUpperCase() + voluntario.especialidad.slice(1);
        
        const disponibilidadClass = `disponibilidad-${voluntario.disponibilidad}`;
        const disponibilidadText = voluntario.disponibilidad === 'disponible' ? 'Disponible' : 
                                   voluntario.disponibilidad === 'ocupado' ? 'Ocupado' : 'No Disponible';
        
        const originalIndex = voluntarios.indexOf(voluntario);
        
        card.className = 'card card-voluntario';
        card.innerHTML = `
            <div class="card-header">
                <div>
                    <div class="card-title">${voluntario.nombre}</div>
                    <div class="card-subtitle">📞 ${voluntario.telefono}</div>
                </div>
                <span class="disponibilidad-badge ${disponibilidadClass}">${disponibilidadText}</span>
            </div>
            <div class="card-body">
                <div class="card-info">
                    <div class="card-info-item"><strong>Especialidad:</strong> <span class="especialidad-badge ${especialidadClass}">${especialidadText}</span></div>
                </div>
            </div>
            <div class="card-footer">
                <a href="tel:${voluntario.telefono}" class="card-contact">Llamar</a>
                <div class="card-actions">
                    <button class="action-btn edit" onclick="editVoluntario(${originalIndex})">✏️ Editar</button>
                    <button class="action-btn delete" onclick="deleteVoluntario(${originalIndex})">🗑️ Eliminar</button>
                </div>
            </div>
        `;
        
        container.appendChild(card);
    });
}

// Función para renderizar la tabla de afectados
function renderAfectados(afectadosToRender) {
    const tbody = document.getElementById('afectadosBody');
    tbody.innerHTML = '';

    if (afectadosToRender.length === 0) {
        tbody.innerHTML = '<tr><td colspan="4" style="text-align: center; padding: 30px;">No se encontraron registros con los criterios de búsqueda.</td></tr>';
        return;
    }

    afectadosToRender.forEach((afectado, index) => {
        const row = document.createElement('tr');
        
        const prioridadClass = `prioridad-${afectado.prioridad}`;
        const prioridadText = afectado.prioridad.charAt(0).toUpperCase() + afectado.prioridad.slice(1);
        
        const requerimientosHTML = afectado.requerimientos
            .map(req => `<span class="requerimiento-tag">${req}</span>`)
            .join('');
        
        row.innerHTML = `
            <td><strong>${afectado.ubicacion}</strong></td>
            <td><div class="requerimientos-list">${requerimientosHTML}</div></td>
            <td><span class="prioridad-badge ${prioridadClass}">${prioridadText}</span></td>
            <td class="action-column">
                <button class="action-btn edit" onclick="editAfectado(${index})">✏️ Editar</button>
                <button class="action-btn delete" onclick="deleteAfectado(${index})">🗑️ Eliminar</button>
            </td>
        `;
        
        tbody.appendChild(row);
    });
}

// Función para filtrar afectados
function filterAfectados() {
    let filtered = afectados;

    // Aplicar filtro por prioridad
    if (currentFilterAfect !== 'all') {
        filtered = filtered.filter(a => a.prioridad === currentFilterAfect);
    }

    // Aplicar filtro por tipo de insumo
    if (insumoFilter) {
        filtered = filtered.filter(a => 
            a.requerimientos.some(req => req.toLowerCase() === insumoFilter.toLowerCase())
        );
    }

    // Aplicar búsqueda
    if (searchTermAfect) {
        const term = searchTermAfect.toLowerCase();
        filtered = filtered.filter(a => 
            a.ubicacion.toLowerCase().includes(term)
        );
    }

    if (viewAfectados === 'table') {
        renderAfectados(filtered);
    } else {
        renderAfectadosCards(filtered);
    }
}

// Función para renderizar tarjetas de afectados
function renderAfectadosCards(afectadosToRender) {
    const container = document.getElementById('afectadosCardsContainer');
    container.innerHTML = '';

    if (afectadosToRender.length === 0) {
        container.innerHTML = '<p style="text-align: center; padding: 30px; color: #4a5568;">No se encontraron registros con los criterios de búsqueda.</p>';
        return;
    }

    afectadosToRender.forEach((afectado, index) => {
        const card = document.createElement('div');
        
        const prioridadClass = `prioridad-${afectado.prioridad}`;
        const prioridadText = afectado.prioridad.charAt(0).toUpperCase() + afectado.prioridad.slice(1);
        const cardClass = `card card-afectado prioridad-${afectado.prioridad}`;
        
        const originalIndex = afectados.indexOf(afectado);
        
        const requerimientosHTML = afectado.requerimientos
            .map(req => `<span class="card-tag">${req}</span>`)
            .join('');
        
        card.className = cardClass;
        card.innerHTML = `
            <div class="card-header">
                <div>
                    <div class="card-title">${afectado.ubicacion}</div>
                </div>
                <span class="prioridad-badge ${prioridadClass}">${prioridadText}</span>
            </div>
            <div class="card-body">
                <div class="card-info">
                    <div class="card-info-item"><strong>Requerimientos:</strong></div>
                </div>
                <div class="card-tags">
                    ${requerimientosHTML}
                </div>
            </div>
            <div class="card-footer">
                <div class="card-actions">
                    <button class="action-btn edit" onclick="editAfectado(${originalIndex})">✏️ Editar</button>
                    <button class="action-btn delete" onclick="deleteAfectado(${originalIndex})">🗑️ Eliminar</button>
                </div>
            </div>
        `;
        
        container.appendChild(card);
    });
}

// Event listeners
document.addEventListener('DOMContentLoaded', function() {
    // Cargar datos desde localStorage o usar iniciales
    cargarDesdeLocalStorage();

    // Establecer fecha de actualización y actualizar en tiempo real
    actualizarFechaHora();
    setInterval(actualizarFechaHora, 1000); // Actualizar cada segundo

    // Sincronización entre pestañas del navegador
    window.addEventListener('storage', function(e) {
        if (e.key === 'asisteVE_refugios' || e.key === 'asisteVE_voluntarios' || e.key === 'asisteVE_afectados') {
            // Recargar datos desde localStorage cuando cambian en otra pestaña
            cargarDesdeLocalStorage();
            
            // Re-renderizar todas las secciones
            renderRefugios(refugios);
            updateStats(refugios);
            renderVoluntarios(voluntarios);
            renderAfectados(afectados);
            
            // Mostrar notificación de actualización
            mostrarNotificacionActualizacion();
        }
    });

    // Botón para limpiar localStorage y resetear datos
    const limpiarDatosBtn = document.getElementById('limpiarDatosBtn');
    if (limpiarDatosBtn) {
        limpiarDatosBtn.addEventListener('click', function() {
            if (confirm('¿Estás seguro de que deseas resetear todos los datos a los valores iniciales? Esta acción no se puede deshacer.')) {
                limpiarLocalStorage();
            }
        });
    }

    // Renderizar refugios iniciales
    renderRefugios(refugios);
    updateStats(refugios);

    // Renderizar voluntarios iniciales
    renderVoluntarios(voluntarios);

    // Renderizar afectados iniciales
    renderAfectados(afectados);

    // Búsqueda refugios
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');

    searchInput.addEventListener('input', function(e) {
        searchTerm = e.target.value;
        filterRefugios();
    });

    searchBtn.addEventListener('click', function() {
        searchTerm = searchInput.value;
        filterRefugios();
    });

    // Filtros por estado de refugios
    const filterBtns = document.querySelectorAll('.filter-btn[data-filter]');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remover clase active de los botones de refugios
            filterBtns.forEach(b => b.classList.remove('active'));
            // Agregar clase active al botón clickeado
            this.classList.add('active');
            
            currentFilter = this.getAttribute('data-filter');
            filterRefugios();
        });
    });

    // Filtro por Estado geográfico para refugios
    const estadoFilterSelect = document.getElementById('estadoFilter');
    if (estadoFilterSelect) {
        estadoFilterSelect.addEventListener('change', function(e) {
            estadoFilter = e.target.value;
            filterRefugios();
        });
    }

    // Búsqueda voluntarios
    const searchVoluntarios = document.getElementById('searchVoluntarios');
    const searchVoluntariosBtn = document.getElementById('searchVoluntariosBtn');

    searchVoluntarios.addEventListener('input', function(e) {
        searchTermVol = e.target.value;
        filterVoluntarios();
    });

    searchVoluntariosBtn.addEventListener('click', function() {
        searchTermVol = searchVoluntarios.value;
        filterVoluntarios();
    });

    // Filtros por especialidad de voluntarios
    const filterBtnsVol = document.querySelectorAll('.filter-btn[data-filter-vol]');
    filterBtnsVol.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remover clase active de los botones de voluntarios
            filterBtnsVol.forEach(b => b.classList.remove('active'));
            // Agregar clase active al botón clickeado
            this.classList.add('active');
            
            currentFilterVol = this.getAttribute('data-filter-vol');
            filterVoluntarios();
        });
    });

    // Búsqueda afectados
    const searchAfectados = document.getElementById('searchAfectados');
    const searchAfectadosBtn = document.getElementById('searchAfectadosBtn');

    searchAfectados.addEventListener('input', function(e) {
        searchTermAfect = e.target.value;
        filterAfectados();
    });

    searchAfectadosBtn.addEventListener('click', function() {
        searchTermAfect = searchAfectados.value;
        filterAfectados();
    });

    // Filtros por prioridad de afectados
    const filterBtnsAfect = document.querySelectorAll('.filter-btn[data-filter-afect]');
    filterBtnsAfect.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remover clase active de los botones de afectados
            filterBtnsAfect.forEach(b => b.classList.remove('active'));
            // Agregar clase active al botón clickeado
            this.classList.add('active');
            
            currentFilterAfect = this.getAttribute('data-filter-afect');
            filterAfectados();
        });
    });

    // Event listener para el dropdown personalizado de estados
    const estadoDropdownBtn = document.getElementById('estadoDropdownBtn');
    const estadoDropdownContent = document.getElementById('estadoDropdownContent');
    const estadoDropdownText = document.getElementById('estadoDropdownText');
    const dropdownItems = document.querySelectorAll('.dropdown-item');

    if (estadoDropdownBtn) {
        // Toggle dropdown
        estadoDropdownBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            this.classList.toggle('active');
            estadoDropdownContent.classList.toggle('show');
        });

        // Manejar selección de items
        dropdownItems.forEach(item => {
            item.addEventListener('click', function() {
                const value = this.getAttribute('data-value');
                const text = this.textContent;

                // Actualizar texto del botón
                estadoDropdownText.textContent = text;

                // Remover clase selected de todos los items
                dropdownItems.forEach(i => i.classList.remove('selected'));

                // Agregar clase selected al item seleccionado
                this.classList.add('selected');

                // Actualizar filtro
                estadoFilter = value;
                filterRefugios();

                // Cerrar dropdown
                estadoDropdownBtn.classList.remove('active');
                estadoDropdownContent.classList.remove('show');
            });
        });

        // Cerrar dropdown al hacer clic fuera
        document.addEventListener('click', function(e) {
            if (!e.target.closest('.custom-dropdown')) {
                estadoDropdownBtn.classList.remove('active');
                estadoDropdownContent.classList.remove('show');
            }
        });
    }

    // Filtro por tipo de insumo para afectados
    const insumoFilterSelect = document.getElementById('insumoFilter');
    if (insumoFilterSelect) {
        insumoFilterSelect.addEventListener('change', function(e) {
            insumoFilter = e.target.value;
            filterAfectados();
        });
    }

    // Toggle vista refugios
    const toggleBtnsRef = document.querySelectorAll('.toggle-btn[data-view-ref]');
    toggleBtnsRef.forEach(btn => {
        btn.addEventListener('click', function() {
            toggleBtnsRef.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            viewRefugios = this.getAttribute('data-view-ref');
            
            const tableContainer = document.getElementById('refugiosTableContainer');
            const cardsContainer = document.getElementById('refugiosCardsContainer');
            
            if (viewRefugios === 'table') {
                tableContainer.style.display = 'block';
                cardsContainer.style.display = 'none';
            } else {
                tableContainer.style.display = 'none';
                cardsContainer.style.display = 'grid';
            }
            
            filterRefugios();
        });
    });

    // Toggle vista voluntarios
    const toggleBtnsVol = document.querySelectorAll('.toggle-btn[data-view-vol]');
    toggleBtnsVol.forEach(btn => {
        btn.addEventListener('click', function() {
            toggleBtnsVol.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            viewVoluntarios = this.getAttribute('data-view-vol');
            
            const tableContainer = document.getElementById('voluntariosTableContainer');
            const cardsContainer = document.getElementById('voluntariosCardsContainer');
            
            if (viewVoluntarios === 'table') {
                tableContainer.style.display = 'block';
                cardsContainer.style.display = 'none';
            } else {
                tableContainer.style.display = 'none';
                cardsContainer.style.display = 'grid';
            }
            
            filterVoluntarios();
        });
    });

    // Toggle vista afectados
    const toggleBtnsAfect = document.querySelectorAll('.toggle-btn[data-view-afect]');
    toggleBtnsAfect.forEach(btn => {
        btn.addEventListener('click', function() {
            toggleBtnsAfect.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            viewAfectados = this.getAttribute('data-view-afect');
            
            const tableContainer = document.getElementById('afectadosTableContainer');
            const cardsContainer = document.getElementById('afectadosCardsContainer');
            
            if (viewAfectados === 'table') {
                tableContainer.style.display = 'block';
                cardsContainer.style.display = 'none';
            } else {
                tableContainer.style.display = 'none';
                cardsContainer.style.display = 'grid';
            }
            
            filterAfectados();
        });
    });

    // Toggle formularios
    document.getElementById('toggleRefugioForm').addEventListener('click', function() {
        const panel = document.getElementById('refugioFormPanel');
        panel.classList.toggle('active');
        this.textContent = panel.classList.contains('active') ? 'Ocultar Formulario' : 'Mostrar Formulario';
    });

    document.getElementById('toggleVoluntarioForm').addEventListener('click', function() {
        const panel = document.getElementById('voluntarioFormPanel');
        panel.classList.toggle('active');
        this.textContent = panel.classList.contains('active') ? 'Ocultar Formulario' : 'Mostrar Formulario';
    });

    document.getElementById('toggleAfectadoForm').addEventListener('click', function() {
        const panel = document.getElementById('afectadoFormPanel');
        panel.classList.toggle('active');
        this.textContent = panel.classList.contains('active') ? 'Ocultar Formulario' : 'Mostrar Formulario';
    });

    // Validaciones en tiempo real - Formulario Refugio
    const refugioNombre = document.getElementById('refugioNombre');
    const refugioUbicacion = document.getElementById('refugioUbicacion');
    const refugioCapacidad = document.getElementById('refugioCapacidad');
    const refugioOcupacion = document.getElementById('refugioOcupacion');
    const refugioEstado = document.getElementById('refugioEstado');
    const refugioContacto = document.getElementById('refugioContacto');

    function validateField(field, errorId, validationFn) {
        const errorElement = document.getElementById(errorId);
        const result = validationFn(field.value);
        
        if (result.isValid) {
            field.classList.remove('error');
            field.classList.add('success');
            errorElement.classList.remove('show');
            errorElement.textContent = '';
        } else {
            field.classList.remove('success');
            field.classList.add('error');
            errorElement.classList.add('show');
            errorElement.textContent = result.message;
        }
        
        return result.isValid;
    }

    refugioNombre.addEventListener('input', function() {
        validateField(this, 'refugioNombreError', function(value) {
            if (!value.trim()) return { isValid: false, message: 'El nombre es requerido' };
            if (value.length < 3) return { isValid: false, message: 'Mínimo 3 caracteres' };
            return { isValid: true };
        });
    });

    refugioUbicacion.addEventListener('input', function() {
        validateField(this, 'refugioUbicacionError', function(value) {
            if (!value.trim()) return { isValid: false, message: 'La ubicación es requerida' };
            if (!value.includes('/')) return { isValid: false, message: 'Formato: Estado/Municipio' };
            return { isValid: true };
        });
    });

    refugioCapacidad.addEventListener('input', function() {
        validateField(this, 'refugioCapacidadError', function(value) {
            if (!value || value < 1) return { isValid: false, message: 'Capacidad mínima: 1 persona' };
            if (value > 10000) return { isValid: false, message: 'Capacidad máxima: 10,000 personas' };
            return { isValid: true };
        });
    });

    refugioOcupacion.addEventListener('input', function() {
        validateField(this, 'refugioOcupacionError', function(value) {
            if (value === '' || value < 0) return { isValid: false, message: 'Ocupación mínima: 0' };
            const capacidad = parseInt(refugioCapacidad.value);
            if (capacidad && value > capacidad) return { isValid: false, message: 'Ocupación no puede exceder capacidad' };
            return { isValid: true };
        });
    });

    refugioEstado.addEventListener('change', function() {
        validateField(this, 'refugioEstadoError', function(value) {
            if (!value) return { isValid: false, message: 'Seleccione un estado' };
            return { isValid: true };
        });
    });

    refugioContacto.addEventListener('input', function() {
        validateField(this, 'refugioContactoError', function(value) {
            if (!value.trim()) return { isValid: false, message: 'El teléfono es requerido' };
            const phoneRegex = /^(0414|0424|0412|0416|0426)\d{7}$/;
            const phoneClean = value.replace(/[-\s]/g, '');
            if (!phoneRegex.test(phoneClean)) return { isValid: false, message: 'Formato: 0414-123-4567' };
            return { isValid: true };
        });
    });

    document.getElementById('refugioForm').addEventListener('submit', function(e) {
        e.preventDefault();
        
        const isNombreValid = validateField(refugioNombre, 'refugioNombreError', function(value) {
            if (!value.trim()) return { isValid: false, message: 'El nombre es requerido' };
            if (value.length < 3) return { isValid: false, message: 'Mínimo 3 caracteres' };
            return { isValid: true };
        });
        
        const isUbicacionValid = validateField(refugioUbicacion, 'refugioUbicacionError', function(value) {
            if (!value.trim()) return { isValid: false, message: 'La ubicación es requerida' };
            if (!value.includes('/')) return { isValid: false, message: 'Formato: Estado/Municipio' };
            return { isValid: true };
        });
        
        const isCapacidadValid = validateField(refugioCapacidad, 'refugioCapacidadError', function(value) {
            if (!value || value < 1) return { isValid: false, message: 'Capacidad mínima: 1 persona' };
            return { isValid: true };
        });
        
        const isOcupacionValid = validateField(refugioOcupacion, 'refugioOcupacionError', function(value) {
            if (value === '' || value < 0) return { isValid: false, message: 'Ocupación mínima: 0' };
            return { isValid: true };
        });
        
        const isEstadoValid = validateField(refugioEstado, 'refugioEstadoError', function(value) {
            if (!value) return { isValid: false, message: 'Seleccione un estado' };
            return { isValid: true };
        });
        
        const isContactoValid = validateField(refugioContacto, 'refugioContactoError', function(value) {
            if (!value.trim()) return { isValid: false, message: 'El teléfono es requerido' };
            const phoneRegex = /^(0414|0424|0412|0416|0426)\d{7}$/;
            const phoneClean = value.replace(/[-\s]/g, '');
            if (!phoneRegex.test(phoneClean)) return { isValid: false, message: 'Formato: 0414-123-4567' };
            return { isValid: true };
        });

        if (isNombreValid && isUbicacionValid && isCapacidadValid && isOcupacionValid && isEstadoValid && isContactoValid) {
            const refugioData = {
                nombre: refugioNombre.value.trim(),
                ubicacion: refugioUbicacion.value.trim(),
                capacidadMaxima: parseInt(refugioCapacidad.value),
                ocupacionActual: parseInt(refugioOcupacion.value),
                estado: refugioEstado.value,
                contacto: refugioContacto.value.trim()
            };
            
            const editIndex = document.getElementById('refugioEditIndex').value;
            
            if (editIndex !== '') {
                // Modo edición - actualizar registro existente
                refugios[parseInt(editIndex)] = refugioData;
                alert('Refugio actualizado exitosamente');
            } else {
                // Modo creación - agregar nuevo registro
                refugios.push(refugioData);
                alert('Refugio agregado exitosamente');
            }
            
            guardarEnLocalStorage();
            filterRefugios();
            updateStats(refugios);
            this.reset();
            
            // Resetear modo edición
            document.getElementById('refugioEditIndex').value = '';
            document.querySelector('.form-section h2').textContent = '➕ Agregar Nuevo Refugio';
            
            // Limpiar clases de validación
            [refugioNombre, refugioUbicacion, refugioCapacidad, refugioOcupacion, refugioEstado, refugioContacto].forEach(field => {
                field.classList.remove('success', 'error');
            });
        }
    });

    // Validaciones en tiempo real - Formulario Voluntario
    const voluntarioNombre = document.getElementById('voluntarioNombre');
    const voluntarioTelefono = document.getElementById('voluntarioTelefono');
    const voluntarioEspecialidad = document.getElementById('voluntarioEspecialidad');
    const voluntarioDisponibilidad = document.getElementById('voluntarioDisponibilidad');

    voluntarioNombre.addEventListener('input', function() {
        validateField(this, 'voluntarioNombreError', function(value) {
            if (!value.trim()) return { isValid: false, message: 'El nombre es requerido' };
            if (value.length < 3) return { isValid: false, message: 'Mínimo 3 caracteres' };
            if (!/^[a-zA-ZáéíóúñÁÉÍÓÚÑ\s]+$/.test(value)) return { isValid: false, message: 'Solo letras y espacios' };
            return { isValid: true };
        });
    });

    voluntarioTelefono.addEventListener('input', function() {
        validateField(this, 'voluntarioTelefonoError', function(value) {
            if (!value.trim()) return { isValid: false, message: 'El teléfono es requerido' };
            const phoneRegex = /^(0414|0424|0412|0416|0426)\d{7}$/;
            const phoneClean = value.replace(/[-\s]/g, '');
            if (!phoneRegex.test(phoneClean)) return { isValid: false, message: 'Formato: 0414-123-4567' };
            return { isValid: true };
        });
    });

    voluntarioEspecialidad.addEventListener('change', function() {
        validateField(this, 'voluntarioEspecialidadError', function(value) {
            if (!value) return { isValid: false, message: 'Seleccione una especialidad' };
            return { isValid: true };
        });
    });

    voluntarioDisponibilidad.addEventListener('change', function() {
        validateField(this, 'voluntarioDisponibilidadError', function(value) {
            if (!value) return { isValid: false, message: 'Seleccione disponibilidad' };
            return { isValid: true };
        });
    });

    document.getElementById('voluntarioForm').addEventListener('submit', function(e) {
        e.preventDefault();
        
        const isNombreValid = validateField(voluntarioNombre, 'voluntarioNombreError', function(value) {
            if (!value.trim()) return { isValid: false, message: 'El nombre es requerido' };
            if (value.length < 3) return { isValid: false, message: 'Mínimo 3 caracteres' };
            return { isValid: true };
        });
        
        const isTelefonoValid = validateField(voluntarioTelefono, 'voluntarioTelefonoError', function(value) {
            if (!value.trim()) return { isValid: false, message: 'El teléfono es requerido' };
            const phoneRegex = /^(0414|0424|0412|0416|0426)\d{7}$/;
            const phoneClean = value.replace(/[-\s]/g, '');
            if (!phoneRegex.test(phoneClean)) return { isValid: false, message: 'Formato: 0414-123-4567' };
            return { isValid: true };
        });
        
        const isEspecialidadValid = validateField(voluntarioEspecialidad, 'voluntarioEspecialidadError', function(value) {
            if (!value) return { isValid: false, message: 'Seleccione una especialidad' };
            return { isValid: true };
        });
        
        const isDisponibilidadValid = validateField(voluntarioDisponibilidad, 'voluntarioDisponibilidadError', function(value) {
            if (!value) return { isValid: false, message: 'Seleccione disponibilidad' };
            return { isValid: true };
        });

        if (isNombreValid && isTelefonoValid && isEspecialidadValid && isDisponibilidadValid) {
            const voluntarioData = {
                nombre: voluntarioNombre.value.trim(),
                telefono: voluntarioTelefono.value.trim(),
                especialidad: voluntarioEspecialidad.value,
                disponibilidad: voluntarioDisponibilidad.value
            };
            
            const editIndex = document.getElementById('voluntarioEditIndex').value;
            
            if (editIndex !== '') {
                // Modo edición - actualizar registro existente
                voluntarios[parseInt(editIndex)] = voluntarioData;
                alert('Voluntario actualizado exitosamente');
            } else {
                // Modo creación - agregar nuevo registro
                voluntarios.push(voluntarioData);
                alert('Voluntario registrado exitosamente');
            }
            
            guardarEnLocalStorage();
            filterVoluntarios();
            this.reset();
            
            // Resetear modo edición
            document.getElementById('voluntarioEditIndex').value = '';
            document.querySelectorAll('.form-section')[1].querySelector('h2').textContent = '➕ Registrar Voluntario';
            
            [voluntarioNombre, voluntarioTelefono, voluntarioEspecialidad, voluntarioDisponibilidad].forEach(field => {
                field.classList.remove('success', 'error');
            });
        }
    });

    // Validaciones en tiempo real - Formulario Afectado
    const afectadoUbicacion = document.getElementById('afectadoUbicacion');
    const afectadoPrioridad = document.getElementById('afectadoPrioridad');
    const requerimientosButtons = document.querySelectorAll('.toggle-option');
    const requerimientosHidden = document.getElementById('requerimientosHidden');
    let requerimientosSeleccionados = [];

    afectadoUbicacion.addEventListener('input', function() {
        validateField(this, 'afectadoUbicacionError', function(value) {
            if (!value.trim()) return { isValid: false, message: 'La ubicación es requerida' };
            if (value.length < 5) return { isValid: false, message: 'Mínimo 5 caracteres' };
            return { isValid: true };
        });
    });

    afectadoPrioridad.addEventListener('change', function() {
        validateField(this, 'afectadoPrioridadError', function(value) {
            if (!value) return { isValid: false, message: 'Seleccione una prioridad' };
            return { isValid: true };
        });
    });

    // Manejar botones de requerimientos como toggles
    requerimientosButtons.forEach(button => {
        button.addEventListener('click', function() {
            const value = this.getAttribute('data-value');
            
            if (this.classList.contains('selected')) {
                // Deseleccionar
                this.classList.remove('selected');
                requerimientosSeleccionados = requerimientosSeleccionados.filter(v => v !== value);
            } else {
                // Seleccionar
                this.classList.add('selected');
                requerimientosSeleccionados.push(value);
            }
            
            // Actualizar input hidden
            requerimientosHidden.value = JSON.stringify(requerimientosSeleccionados);
            
            // Limpiar error si hay selección
            if (requerimientosSeleccionados.length > 0) {
                const errorElement = document.getElementById('afectadoRequerimientosError');
                errorElement.classList.remove('show');
                errorElement.textContent = '';
            }
        });
    });

    document.getElementById('afectadoForm').addEventListener('submit', function(e) {
        e.preventDefault();
        
        const requerimientosError = document.getElementById('afectadoRequerimientosError');
        
        if (requerimientosSeleccionados.length === 0) {
            requerimientosError.classList.add('show');
            requerimientosError.textContent = 'Seleccione al menos un requerimiento';
            return;
        } else {
            requerimientosError.classList.remove('show');
            requerimientosError.textContent = '';
        }
        
        const isUbicacionValid = validateField(afectadoUbicacion, 'afectadoUbicacionError', function(value) {
            if (!value.trim()) return { isValid: false, message: 'La ubicación es requerida' };
            return { isValid: true };
        });
        
        const isPrioridadValid = validateField(afectadoPrioridad, 'afectadoPrioridadError', function(value) {
            if (!value) return { isValid: false, message: 'Seleccione una prioridad' };
            return { isValid: true };
        });

        if (isUbicacionValid && isPrioridadValid && requerimientosSeleccionados.length > 0) {
            const afectadoData = {
                ubicacion: afectadoUbicacion.value.trim(),
                requerimientos: requerimientosSeleccionados,
                prioridad: afectadoPrioridad.value
            };
            
            const editIndex = document.getElementById('afectadoEditIndex').value;
            
            if (editIndex !== '') {
                // Modo edición - actualizar registro existente
                afectados[parseInt(editIndex)] = afectadoData;
                alert('Afectado/Necesidad actualizado exitosamente');
            } else {
                // Modo creación - agregar nuevo registro
                afectados.push(afectadoData);
                alert('Necesidad reportada exitosamente');
            }
            
            guardarEnLocalStorage();
            filterAfectados();
            this.reset();
            
            // Resetear botones de requerimientos
            requerimientosButtons.forEach(btn => btn.classList.remove('selected'));
            requerimientosSeleccionados = [];
            requerimientosHidden.value = '';
            
            // Resetear modo edición
            document.getElementById('afectadoEditIndex').value = '';
            document.querySelectorAll('.form-section')[2].querySelector('h2').textContent = '➕ Reportar Afectado/Necesidad';
            
            [afectadoUbicacion, afectadoPrioridad].forEach(field => {
                field.classList.remove('success', 'error');
            });
        }
    });

    // Botón flotante (FAB) y Modal
    const fabAdd = document.getElementById('fabAdd');
    const modalRegistro = document.getElementById('modalRegistro');
    const modalClose = document.querySelector('.modal-close');
    const modalOptions = document.querySelectorAll('.modal-option');

    // Abrir modal al hacer clic en FAB
    fabAdd.addEventListener('click', function() {
        modalRegistro.classList.add('show');
    });

    // Cerrar modal al hacer clic en X
    modalClose.addEventListener('click', function() {
        modalRegistro.classList.remove('show');
    });

    // Cerrar modal al hacer clic fuera del contenido
    modalRegistro.addEventListener('click', function(e) {
        if (e.target === modalRegistro) {
            modalRegistro.classList.remove('show');
        }
    });

    // Manejar selección de tipo de registro
    modalOptions.forEach(option => {
        option.addEventListener('click', function() {
            const formType = this.getAttribute('data-form');
            modalRegistro.classList.remove('show');

            // Scroll al formulario correspondiente y abrirlo
            if (formType === 'refugio') {
                const refugioSection = document.querySelector('.form-section');
                const refugioToggle = document.getElementById('toggleRefugioForm');
                const refugioPanel = document.getElementById('refugioFormPanel');
                
                refugioSection.scrollIntoView({ behavior: 'smooth' });
                if (!refugioPanel.classList.contains('active')) {
                    refugioToggle.click();
                }
            } else if (formType === 'voluntario') {
                const voluntarioSection = document.querySelectorAll('.form-section')[1];
                const voluntarioToggle = document.getElementById('toggleVoluntarioForm');
                const voluntarioPanel = document.getElementById('voluntarioFormPanel');
                
                voluntarioSection.scrollIntoView({ behavior: 'smooth' });
                if (!voluntarioPanel.classList.contains('active')) {
                    voluntarioToggle.click();
                }
            } else if (formType === 'afectado') {
                const afectadoSection = document.querySelectorAll('.form-section')[2];
                const afectadoToggle = document.getElementById('toggleAfectadoForm');
                const afectadoPanel = document.getElementById('afectadoFormPanel');
                
                afectadoSection.scrollIntoView({ behavior: 'smooth' });
                if (!afectadoPanel.classList.contains('active')) {
                    afectadoToggle.click();
                }
            }
        });
    });

    // Funciones para eliminar registros
    window.deleteRefugio = function(index) {
        if (!isAdminLoggedIn) {
            alert('No tienes permiso para eliminar registros');
            return;
        }
        
        if (confirm('¿Estás seguro de que deseas eliminar este refugio?')) {
            refugios.splice(index, 1);
            guardarEnLocalStorage();
            filterRefugios();
            updateStats(refugios);
            alert('Refugio eliminado exitosamente');
        }
    };

    window.deleteVoluntario = function(index) {
        if (!isAdminLoggedIn) {
            alert('No tienes permiso para eliminar registros');
            return;
        }
        
        if (confirm('¿Estás seguro de que deseas eliminar este voluntario?')) {
            voluntarios.splice(index, 1);
            guardarEnLocalStorage();
            filterVoluntarios();
            alert('Voluntario eliminado exitosamente');
        }
    };

    window.deleteAfectado = function(index) {
        if (!isAdminLoggedIn) {
            alert('No tienes permiso para eliminar registros');
            return;
        }
        
        if (confirm('¿Estás seguro de que deseas eliminar este registro de afectado/necesidad?')) {
            afectados.splice(index, 1);
            guardarEnLocalStorage();
            filterAfectados();
            alert('Registro eliminado exitosamente');
        }
    };

    // Funciones para editar registros
    window.editRefugio = function(index) {
        if (!isAdminLoggedIn) {
            alert('No tienes permiso para editar registros');
            return;
        }
        
        const refugio = refugios[index];
        
        // Cargar datos en el formulario
        document.getElementById('refugioNombre').value = refugio.nombre;
        document.getElementById('refugioUbicacion').value = refugio.ubicacion;
        document.getElementById('refugioCapacidad').value = refugio.capacidadMaxima;
        document.getElementById('refugioOcupacion').value = refugio.ocupacionActual;
        document.getElementById('refugioEstado').value = refugio.estado;
        
        // Guardar índice de edición
        document.getElementById('refugioEditIndex').value = index;
        
        // Cambiar título del formulario
        document.querySelector('.form-section h2').textContent = '✏️ Editar Refugio';
        
        // Abrir el formulario
        const refugioPanel = document.getElementById('refugioFormPanel');
        const refugioToggle = document.getElementById('toggleRefugioForm');
        if (!refugioPanel.classList.contains('active')) {
            refugioToggle.click();
        }
        
        // Scroll al formulario
        document.querySelector('.form-section').scrollIntoView({ behavior: 'smooth' });
    };

    window.editVoluntario = function(index) {
        if (!isAdminLoggedIn) {
            alert('No tienes permiso para editar registros');
            return;
        }
        
        const voluntario = voluntarios[index];
        
        // Cargar datos en el formulario
        document.getElementById('voluntarioNombre').value = voluntario.nombre;
        document.getElementById('voluntarioTelefono').value = voluntario.telefono;
        document.getElementById('voluntarioEspecialidad').value = voluntario.especialidad;
        document.getElementById('voluntarioDisponibilidad').value = voluntario.disponibilidad;
        
        // Guardar índice de edición
        document.getElementById('voluntarioEditIndex').value = index;
        
        // Cambiar título del formulario
        document.querySelectorAll('.form-section')[1].querySelector('h2').textContent = '✏️ Editar Voluntario';
        
        // Abrir el formulario
        const voluntarioPanel = document.getElementById('voluntarioFormPanel');
        const voluntarioToggle = document.getElementById('toggleVoluntarioForm');
        if (!voluntarioPanel.classList.contains('active')) {
            voluntarioToggle.click();
        }
        
        // Scroll al formulario
        document.querySelectorAll('.form-section')[1].scrollIntoView({ behavior: 'smooth' });
    };

    window.editAfectado = function(index) {
        if (!isAdminLoggedIn) {
            alert('No tienes permiso para editar registros');
            return;
        }
        
        const afectado = afectados[index];
        
        // Cargar datos en el formulario
        document.getElementById('afectadoUbicacion').value = afectado.ubicacion;
        document.getElementById('afectadoPrioridad').value = afectado.prioridad;
        
        // Cargar requerimientos en los botones toggle
        requerimientosSeleccionados = [...afectado.requerimientos];
        document.getElementById('requerimientosHidden').value = JSON.stringify(requerimientosSeleccionados);
        
        const toggleButtons = document.querySelectorAll('.toggle-option');
        toggleButtons.forEach(btn => {
            const value = btn.getAttribute('data-value');
            if (requerimientosSeleccionados.includes(value)) {
                btn.classList.add('selected');
            } else {
                btn.classList.remove('selected');
            }
        });
        
        // Guardar índice de edición
        document.getElementById('afectadoEditIndex').value = index;
        
        // Cambiar título del formulario
        document.querySelectorAll('.form-section')[2].querySelector('h2').textContent = '✏️ Editar Afectado/Necesidad';
        
        // Abrir el formulario
        const afectadoPanel = document.getElementById('afectadoFormPanel');
        const afectadoToggle = document.getElementById('toggleAfectadoForm');
        if (!afectadoPanel.classList.contains('active')) {
            afectadoToggle.click();
        }
        
        // Scroll al formulario
        document.querySelectorAll('.form-section')[2].scrollIntoView({ behavior: 'smooth' });
    };
});