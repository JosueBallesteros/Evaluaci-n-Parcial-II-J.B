import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DataService, Empleado } from '../../services/data.service';

@Component({
  selector: 'app-empleados',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="container">
      <h2>Gestion de Empleados</h2>
      
      <form (ngSubmit)="guardar()" class="form-card">
        <div class="form-group">
          <label>Nombre:</label>
          <input type="text" [(ngModel)]="empleado.nombre" name="nombre" required>
        </div>
        <div class="form-group">
          <label>Cargo:</label>
          <input type="text" [(ngModel)]="empleado.cargo" name="cargo" required>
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
            <th>Nombre</th>
            <th>Cargo</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let e of empleados">
            <td>{{ e.id }}</td>
            <td>{{ e.nombre }}</td>
            <td>{{ e.cargo }}</td>
            <td>
              <button class="btn-edit" (click)="editar(e)">Editar</button>
              <button class="btn-delete" (click)="eliminar(e.id!)">Eliminar</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  `
})
export class EmpleadosComponent implements OnInit {
  empleados: Empleado[] = [];
  empleado: Empleado = { nombre: '', cargo: '' };
  editando = false;

  constructor(private dataService: DataService, private cdr: ChangeDetectorRef) { }

  ngOnInit() {
    this.cargar();
  }

  cargar() {
    this.dataService.getEmpleados().subscribe(data => {
      this.empleados = data;
      this.cdr.detectChanges();
    });
  }

  guardar() {
    if (this.editando && this.empleado.id) {
      this.dataService.updateEmpleado(this.empleado.id, this.empleado).subscribe(() => {
        this.cargar();
        this.cancelar();
      });
    } else {
      this.dataService.createEmpleado(this.empleado).subscribe(() => {
        this.cargar();
        this.cancelar();
      });
    }
  }

  editar(e: Empleado) {
    this.empleado = { ...e };
    this.editando = true;
  }

  eliminar(id: number) {
    if (confirm('¿Eliminar este empleado?')) {
      this.dataService.deleteEmpleado(id).subscribe(() => this.cargar());
    }
  }

  cancelar() {
    this.empleado = { nombre: '', cargo: '' };
    this.editando = false;
  }
}
