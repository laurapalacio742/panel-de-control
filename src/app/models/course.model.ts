export interface Course {
  id: number;
  name: string;
  duration: number;
  level: 'Básico' | 'Intermedio' | 'Avanzado';
  status: 'Activo' | 'Inactivo';
}