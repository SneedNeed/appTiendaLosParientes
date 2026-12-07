// Imprimir una cadena de texto plana en el flujo actual
function escribirTexto(encoder, cadena) {
    return encoder.text(cadena);
}

// Escribir una línea de texto acompañada obligatoriamente de un retorno de carro
function escribirLinea(encoder, cadena) {
    return encoder.line(cadena);
}

// Alimentar papel hacia adelante en blanco para asegurar visibilidad fuera de la ranura de salida
function avanzarLineas(encoder, numeroLineas) {
    return encoder.feed(numeroLineas);
}

// Generar una línea divisoria horizontal ajustada dinámicamente al ancho de los 80mm
function imprimirSeparador(encoder, caracterSeparador = '-') {
    const anchoMaximo = 48; // Límite típico de caracteres en papel de 80mm
    return encoder.line(caracterSeparador.repeat(anchoMaximo));
}

// Formatear dos columnas de texto alineadas perfectamente a los extremos izquierdo y derecho
function formatearFilaDosColumnas(encoder, izquierda, derecha) {
    const anchoMaximo = 48;
    const espaciosNecesarios = anchoMaximo - (izquierda.length + derecha.length);
    
    if (espaciosNecesarios > 0) {
        return encoder.line(izquierda + ' '.repeat(espaciosNecesarios) + derecha);
    }
    // Si excede el tamaño, realiza un truncado preventivo o salto
    return encoder.line(izquierda.substring(0, 30) + ' ' + derecha.substring(0, 17));
}
