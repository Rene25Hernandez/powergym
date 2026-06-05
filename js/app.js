// Funciones mejoradas con feedback visual y simulación de inscripción

function Inscribete(plan) {
    let mensaje = `🔥 ¡Has elegido el plan ${plan}! 🔥\n\nTe redirigiremos al área de pago seguro.\n\n¿Quieres continuar con la inscripción?`;
    if (confirm(mensaje)) {
        alert(`✅ ¡Gracias por confiar en PowerGym! Un asesor se pondrá en contacto para activar tu membresía ${plan}. ¡Prepárate para transformarte! 🏋️‍♂️`);
        console.log(`[INSCRIPCIÓN] Plan seleccionado: ${plan} - ${new Date().toLocaleString()}`);
        // Aquí puedes agregar lógica real de redirección o guardado en backend
    } else {
        alert("Puedes revisar otros planes cuando quieras. ¡Te esperamos!");
    }
}

function entrenador(nombre) {
    let opcion = confirm(`💪 ¿Deseas reservar una sesión de prueba con ${nombre}? \n\nPodrás conocer su metodología y ajustar tu plan.`);
    if (opcion) {
        alert(`✨ Excelente elección. El entrenador ${nombre} te contactará en las próximas 24 horas. ¡Prepara tus metas! ✨`);
        console.log(`[ENTRENADOR] Cliente seleccionó a: ${nombre}`);
    } else {
        alert("Sin problema, puedes ver otros entrenadores. ¡Todos son cracks!");
    }
}

// Scroll suave al hacer clic en navegación
document.querySelectorAll('.nav-links a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href');
        if (targetId && targetId !== '#') {
            e.preventDefault();
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({ behavior: 'smooth' });
            }
        }
    });
});