// LECTOR DE PDF - BIBLIOTECA BABYLON
let currentZoom = 100;
let isFullscreen = false;

// Función para cargar el PDF desde parámetros de URL
function cargarPDF() {
    const urlParams = new URLSearchParams(window.location.search);
    const titulo = urlParams.get('titulo') || '#';
    const pdfPath = urlParams.get('pdf') || 'PDF/Cien years de soledad.pdf';
    
    document.getElementById('titulo-libro').textContent = titulo;
    document.getElementById('pdf-embed').src = pdfPath;
}

// Función para volver al catálogo
function volverAlCatalogo() {
    window.location.href = 'libros.html';
}

// Función para cambiar zoom
function cambiarZoom(direccion) {
    const pdfEmbed = document.getElementById('pdf-embed');
    
    if (direccion === 'in' && currentZoom < 200) {
        currentZoom += 25;
    } else if (direccion === 'out' && currentZoom > 50) {
        currentZoom -= 25;
    }
    
    pdfEmbed.style.transform = `scale(${currentZoom / 100})`;
    pdfEmbed.style.transformOrigin = 'top left';
}

// Función para pantalla completa
function toggleFullscreen() {
    const lectorContainer = document.querySelector('.lector-container');
    
    if (!isFullscreen) {
        if (lectorContainer.requestFullscreen) {
            lectorContainer.requestFullscreen();
        } else if (lectorContainer.webkitRequestFullscreen) {
            lectorContainer.webkitRequestFullscreen();
        } else if (lectorContainer.msRequestFullscreen) {
            lectorContainer.msRequestFullscreen();
        }
        isFullscreen = true;
    } else {
        if (document.exitFullscreen) {
            document.exitFullscreen();
        } else if (document.webkitExitFullscreen) {
            document.webkitExitFullscreen();
        } else if (document.msExitFullscreen) {
            document.msExitFullscreen();
        }
        isFullscreen = false;
    }
}

// Función para abrir PDF desde catálogo (llamada desde otros archivos)
function abrirLector(titulo, pdfPath) {
    const url = `lector.html?titulo=${encodeURIComponent(titulo)}&pdf=${encodeURIComponent(pdfPath)}`;
    window.open(url, '_blank');
}

// Event listeners
document.addEventListener('DOMContentLoaded', function() {
    cargarPDF();
    
    // Atajos de teclado
    document.addEventListener('keydown', function(e) {
        if (e.ctrlKey || e.metaKey) {
            switch(e.key) {
                case '=':
                    e.preventDefault();
                    cambiarZoom('in');
                    break;
                case '-':
                    e.preventDefault();
                    cambiarZoom('out');
                    break;
                case 'f':
                    e.preventDefault();
                    toggleFullscreen();
                    break;
            }
        }
    });
});

// Detectar cambios en pantalla completa
document.addEventListener('fullscreenchange', function() {
    isFullscreen = !!document.fullscreenElement;
});

document.addEventListener('webkitfullscreenchange', function() {
    isFullscreen = !!document.webkitFullscreenElement;
});

document.addEventListener('msfullscreenchange', function() {
    isFullscreen = !!document.msFullscreenElement;
}); 