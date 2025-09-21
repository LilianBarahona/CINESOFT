
document.addEventListener('DOMContentLoaded', () => {
    // Selecciona todos los botones de asiento en la página
    const seatButtons = document.querySelectorAll('.d-flex.flex-wrap.justify-content-center button');

    // Itera sobre cada botón y añade un evento de clic
    seatButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Alterna la clase 'active' para cambiar el color del asiento
            button.classList.toggle('active');

            // Puedes agregar más lógica aquí, como guardar los asientos seleccionados
            // en un arreglo o actualizar un contador.
        });
    });
});