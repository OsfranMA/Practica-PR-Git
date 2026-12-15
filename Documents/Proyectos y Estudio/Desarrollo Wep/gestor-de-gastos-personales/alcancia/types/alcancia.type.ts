export type TipoMovimiento = 'gasto' | 'ingreso';
export type TipoCategoria = 'Comida' | 'Transporte' | 'Hogar/Servicios' | 'Salud/Estudio' | 'Ocio/Gustos' | 'Otros';
export type TipoNiveles = 'Novato' | 'Aprendiz' | 'Ahorrador' | 'Constante' | 'Estratega' | 'Experto' | 'Maestro' | 'Élite' | 'Leyenda' | 'Gran Maestro de Finanzas';
export type EstadoUI = 'idle' | 'cargando' | 'vacio' | 'error';

interface Movimiento {
    readonly id: string;
    monto: number;
    categoria: TipoCategoria | 'Ingreso';
    tipo: TipoMovimiento;
    nota?: string; 
};

interface ProgresoUsuario {
    rango: TipoNiveles;
    puntosConstantes: number;
    nivelActual: number;
    imgNivelActual: string;
}

interface EstadoAplicacion {
    estado: EstadoUI;
    mensajeError?: string;
}