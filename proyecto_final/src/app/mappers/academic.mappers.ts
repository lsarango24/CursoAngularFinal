import { CategoryApi, CategoryView } from '../models/category.model';
import { ProductApi, ProductView } from '../models/product.model';
import { StudentApi, StudentView } from '../models/student.model';
import { TaskApi, TaskPriority, TaskStatus, TaskView } from '../models/task.model';

/*
 * Objetivo del archivo:
 * Convertir datos del backend a datos listos para la vista.
 *
 * Que debe completar el estudiante:
 * Actividad 1:
 * - Completar los TODO de ProductView.
 *
 * Actividad 2:
 * - Completar el formato de dueDateLabel en TaskView.
 *
 * Actividad 3:
 * - Agregar un mapper nuevo cuando cree un endpoint nuevo.
 *
 * Pista:
 * La API puede usar snake_case, pero la vista puede usar nombres mas comodos.
 *
 * Criterio tecnico:
 * - El mapper no debe hacer peticiones HTTP.
 * - El mapper no debe modificar el objeto recibido.
 * - El mapper debe devolver un objeto nuevo.
 */

export function mapCategoryApiToView(category: CategoryApi): CategoryView {
  return {
    id: category.id,
    name: category.name,
    description: category.description ?? 'Sin descripcion',
    createdAtLabel: new Date(category.created_at).toLocaleDateString('es-EC', {
      year: 'numeric',
      month: 'long',
      day: '2-digit',
    }),
  };
}

export function mapProductApiToView(product: ProductApi): ProductView {
  const stockLabel = product.stock === 0
    ? 'Sin stock'
    : product.stock < 5
      ? `${product.stock} unidad${product.stock === 1 ? '' : 'es'} (Quedan pocas unidades)`
      : `${product.stock} unidades`;

  return {
    id: product.id,
    name: product.name,
    priceLabel: `$${product.price.toFixed(2)}`,
    stockLabel,
    categoryName: product.category_name,
  };
}

export function mapStudentApiToView(student: StudentApi): StudentView {
  const normalizedFirstName = student.first_name.trim();
  const normalizedLastName = student.last_name.trim();

  return {
    id: student.id,
    fullName: `${normalizedLastName}, ${normalizedFirstName}`,
    email: student.email,
    active: student.active,
    activeLabel: student.active ? 'Activo' : 'Inactivo',
  };
}

export function mapTaskApiToView(task: TaskApi): TaskView {
  return {
    id: task.id,
    title: task.title,
    summary: task.description ?? 'Sin descripcion',
    status: task.status,
    statusLabel: mapTaskStatusToLabel(task.status),
    priorityLabel: mapTaskPriorityToLabel(task.priority),
    studentLabel: task.student_name ?? 'Sin estudiante asignado',
    dueDateLabel: task.due_date
      ? new Date(task.due_date).toLocaleDateString('es-EC', {
          year: 'numeric',
          month: 'long',
          day: '2-digit',
        })
      : 'Sin fecha',
  };
}

export function mapTaskStatusToLabel(status: TaskStatus): string {
  const labels: Record<TaskStatus, string> = {
    pending: 'Pendiente',
    in_progress: 'En progreso',
    done: 'Terminada',
  };

  return labels[status];
}

export function mapTaskPriorityToLabel(priority: TaskPriority): string {
  const labels: Record<TaskPriority, string> = {
    low: 'Baja - menos urgente',
    medium: 'Media - prioridad normal',
    high: 'Alta - resolver primero',
  };

  return labels[priority];
}
