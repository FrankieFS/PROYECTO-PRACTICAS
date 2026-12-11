// Esta función me ayuda a elegir los colores y la etiqueta visual según el estado de cada registro
export function obtenerEstilosEstado(estado) {
  const estadoNormalizado = (estado || 'Pendiente').toLowerCase();
  if (estadoNormalizado === 'aprobado') {
    return {
      borde: '#16A34A',
      fondoBadge: '#C7F0D3',
      textoBadge: '#14532D',
      etiqueta: 'APROBADO',
      esAprobado: true,
      esRechazado: false
    };
  }
  if (estadoNormalizado === 'rechazado') {
    return {
      borde: '#DC2626',
      fondoBadge: '#FECACA',
      textoBadge: '#7F1D1D',
      etiqueta: 'RECHAZADO',
      esAprobado: false,
      esRechazado: true
    };
  }
  return {
    borde: '#D97706',
    fondoBadge: '#FFE3B3',
    textoBadge: '#7C2D12',
    etiqueta: 'PENDIENTE',
    esAprobado: false,
    esRechazado: false
  };
}
