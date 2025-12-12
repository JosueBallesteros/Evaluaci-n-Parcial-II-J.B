import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DataService, Proyecto, Cliente } from '../../services/data.service';

@Component({
  selector: 'app-proyectos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="container">
      <h2>Gestion de Proyectos</h2>
      
      <form (ngSubmit)="guardar()" class="form-card">
        <div class="form-group">
          <label>Nombre:</label>
          <input type="text" [(ngModel)]="proyecto.nombre" name="nombre" required>
        </div>
        <div class="form-group">
          <label>Fecha Inicio:</label>
          <input type="date" [(ngModel)]="proyecto.fechaInicio" name="fechaInicio" required>
        </div>
        <div class="form-group">
          <label>Cliente:</label>
          <select [(ngModel)]="proyecto.clienteId" name="clienteId" required>
            <option value="">-- Seleccione Cliente --</option>
            <option *ngFor="let c of clientes" [value]="c.id">{{ c.nombre }} - {{ c.empresa }}</option>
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
            <th>Nombre</th>
            <th>Fecha Inicio</th>
            <th>Cliente</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let p of proyectos">
            <td>{{ p.id }}</td>
            <td>{{ p.nombre }}</td>
            <td>{{ p.fechaInicio | date:'yyyy-MM-dd' }}</td>
            <td>{{ p.cliente?.nombre }} - {{ p.cliente?.empresa }}</td>
            <td>
              <button class="btn-edit" (click)="editar(p)">Editar</button>
              <button class="btn-delete" (click)="eliminar(p.id!)">Eliminar</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  `
})
export class ProyectosComponent implements OnInit {
  proyectos: Proyecto[] = [];
  clientes: Cliente[] = [];
  proyecto: Proyecto = { nombre: '', fechaInicio: '', clienteId: 0 };
  editando = false;

  constructor(private dataService: DataService, private cdr: ChangeDetectorRef) { }

  ngOnInit() {
    this.cargar();
    this.cargarClientes();
  }

  cargar() {
    this.dataService.getProyectos().subscribe(data => {
      this.proyectos = data;
      this.cdr.detectChanges();
    });
  }

  cargarClientes() {
    this.dataService.getClientes().subscribe(data => {
      this.clientes = data;
      this.cdr.detectChanges();
    });
  }

  guardar() {
    if (this.editando && this.proyecto.id) {
      this.dataService.updateProyecto(this.proyecto.id, this.proyecto).subscribe(() => {
        this.cargar();
        this.cancelar();
      });
    } else {
      this.dataService.createProyecto(this.proyecto).subscribe(() => {
        this.cargar();
        this.cancelar();
      });
    }
  }

  editar(p: Proyecto) {
    this.proyecto = { ...p, fechaInicio: p.fechaInicio.split('T')[0] };
    this.editando = true;
  }

  eliminar(id: number) {
    if (confirm('¿Eliminar este proyecto?')) {
      this.dataService.deleteProyecto(id).subscribe(() => this.cargar());
    }
  }

  cancelar() {
    this.proyecto = { nombre: '', fechaInicio: '', clienteId: 0 };
    this.editando = false;
  }
}
