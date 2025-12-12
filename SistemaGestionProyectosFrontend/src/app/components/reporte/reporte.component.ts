import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DataService, Asignacion } from '../../services/data.service';

@Component({
  selector: 'app-reporte',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="container">
      <h2>Reporte de Asignaciones</h2>
      
      <div class="report-info">
        <p>Este reporte muestra todas las asignaciones de tareas a empleados en los diferentes proyectos.</p>
      </div>

      <div class="form-card" style="margin-bottom: 1.5rem;">
        <div class="form-group">
          <label>Buscar por Empleado:</label>
          <select [(ngModel)]="empleadoFiltro" (change)="filtrar()">
            <option value="">-- Todos los Empleados --</option>
            <option *ngFor="let emp of empleadosUnicos" [value]="emp">{{ emp }}</option>
          </select>
        </div>
      </div>

      <table class="data-table report-table">
        <thead>
          <tr>
            <th>Empleado</th>
            <th>Proyecto</th>
            <th>Tarea</th>
            <th>Estado</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let a of asignacionesFiltradas">
            <td>{{ a.nombreEmpleado }}</td>
            <td>{{ a.nombreProyecto }}</td>
            <td>{{ a.nombreTarea }}</td>
            <td><span class="estado-badge" [class]="'estado-' + a.estadoTarea.toLowerCase().replace(' ', '-')">{{ a.estadoTarea }}</span></td>
          </tr>
          <tr *ngIf="asignacionesFiltradas.length === 0">
            <td colspan="4" class="empty-message">No hay asignaciones registradas</td>
          </tr>
        </tbody>
      </table>

      <div class="report-summary">
        <p><strong>Total de asignaciones:</strong> {{ asignacionesFiltradas.length }}</p>
      </div>
    </div>
  `
})
export class ReporteComponent implements OnInit {
  asignaciones: Asignacion[] = [];
  asignacionesFiltradas: Asignacion[] = [];
  empleadosUnicos: string[] = [];
  empleadoFiltro: string = '';

  constructor(private dataService: DataService, private cdr: ChangeDetectorRef) { }

  ngOnInit() {
    this.cargar();
  }

  cargar() {
    this.dataService.getAsignaciones().subscribe(data => {
      this.asignaciones = data;
      this.asignacionesFiltradas = data;
      this.empleadosUnicos = [...new Set(data.map(a => a.nombreEmpleado))].sort();
      this.cdr.detectChanges();
    });
  }

  filtrar() {
    if (this.empleadoFiltro === '') {
      this.asignacionesFiltradas = this.asignaciones;
    } else {
      this.asignacionesFiltradas = this.asignaciones.filter(
        a => a.nombreEmpleado === this.empleadoFiltro
      );
    }
  }
}
