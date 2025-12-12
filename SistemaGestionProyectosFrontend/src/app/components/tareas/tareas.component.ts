import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DataService, Tarea, Proyecto, Empleado } from '../../services/data.service';

@Component({
  selector: 'app-tareas',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="container">
      <h2>Gestion de Tareas</h2>
      
      <form (ngSubmit)="guardar()" class="form-card">
        <div class="form-group">
          <label>Descripcion:</label>
          <input type="text" [(ngModel)]="tarea.descripcion" name="descripcion" required>
        </div>
        <div class="form-group">
          <label>Estado:</label>
          <select [(ngModel)]="tarea.estado" name="estado" required>
            <option value="">-- Seleccione Estado --</option>
            <option value="Pendiente">Pendiente</option>
            <option value="En Progreso">En Progreso</option>
            <option value="Completada">Completada</option>
          </select>
        </div>
        <div class="form-group">
          <label>Proyecto:</label>
          <select [(ngModel)]="tarea.proyectoId" name="proyectoId" required>
            <option value="">-- Seleccione Proyecto --</option>
            <option *ngFor="let p of proyectos" [value]="p.id">{{ p.nombre }}</option>
          </select>
        </div>
        <div class="form-group">
          <label>Empleado:</label>
          <select [(ngModel)]="tarea.empleadoId" name="empleadoId" required>
            <option value="">-- Seleccione Empleado --</option>
            <option *ngFor="let e of empleados" [value]="e.id">{{ e.nombre }} - {{ e.cargo }}</option>
          </select>
        </div>
        <div class="form-actions">
          <button type="submit" class="btn-primary">{{ editando ? 'Actualizar' : 'Guardar' }}</button>
          <button type="button" class="btn-secondary" *ngIf="editando" (click)="cancelar()">Cancelar</button>
        </div>
      </form>

      <table class="data-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Descripcion</th>
            <th>Estado</th>
            <th>Proyecto</th>
            <th>Empleado</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let t of tareas">
            <td>{{ t.id }}</td>
            <td>{{ t.descripcion }}</td>
            <td><span class="estado-badge" [class]="'estado-' + t.estado.toLowerCase().replace(' ', '-')">{{ t.estado }}</span></td>
            <td>{{ t.proyecto?.nombre }}</td>
            <td>{{ t.empleado?.nombre }}</td>
            <td>
              <button class="btn-edit" (click)="editar(t)">Editar</button>
              <button class="btn-delete" (click)="eliminar(t.id!)">Eliminar</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  `
})
export class TareasComponent implements OnInit {
  tareas: Tarea[] = [];
  proyectos: Proyecto[] = [];
  empleados: Empleado[] = [];
  tarea: Tarea = { descripcion: '', estado: '', proyectoId: 0, empleadoId: 0 };
  editando = false;

  constructor(private dataService: DataService, private cdr: ChangeDetectorRef) { }

  ngOnInit() {
    this.cargar();
    this.cargarProyectos();
    this.cargarEmpleados();
  }

  cargar() {
    this.dataService.getTareas().subscribe(data => {
      this.tareas = data;
      this.cdr.detectChanges();
    });
  }

  cargarProyectos() {
    this.dataService.getProyectos().subscribe(data => {
      this.proyectos = data;
      this.cdr.detectChanges();
    });
  }

  cargarEmpleados() {
    this.dataService.getEmpleados().subscribe(data => {
      this.empleados = data;
      this.cdr.detectChanges();
    });
  }

  guardar() {
    if (this.editando && this.tarea.id) {
      this.dataService.updateTarea(this.tarea.id, this.tarea).subscribe(() => {
        this.cargar();
        this.cancelar();
      });
    } else {
      this.dataService.createTarea(this.tarea).subscribe(() => {
        this.cargar();
        this.cancelar();
      });
    }
  }

  editar(t: Tarea) {
    this.tarea = { ...t };
    this.editando = true;
  }

  eliminar(id: number) {
    if (confirm('¿Eliminar esta tarea?')) {
      this.dataService.deleteTarea(id).subscribe(() => this.cargar());
    }
  }

  cancelar() {
    this.tarea = { descripcion: '', estado: '', proyectoId: 0, empleadoId: 0 };
    this.editando = false;
  }
}
