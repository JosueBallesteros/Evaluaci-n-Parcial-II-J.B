import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DataService, Cliente } from '../../services/data.service';

@Component({
  selector: 'app-clientes',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="container">
      <h2>Gestion de Clientes</h2>
      
      <form (ngSubmit)="guardar()" class="form-card">
        <div class="form-group">
          <label>Nombre:</label>
          <input type="text" [(ngModel)]="cliente.nombre" name="nombre" required>
        </div>
        <div class="form-group">
          <label>Empresa:</label>
          <input type="text" [(ngModel)]="cliente.empresa" name="empresa" required>
        </div>
        <div class="form-group">
          <label>Correo:</label>
          <input type="email" [(ngModel)]="cliente.correo" name="correo" required>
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
            <th>Empresa</th>
            <th>Correo</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let c of clientes">
            <td>{{ c.id }}</td>
            <td>{{ c.nombre }}</td>
            <td>{{ c.empresa }}</td>
            <td>{{ c.correo }}</td>
            <td>
              <button class="btn-edit" (click)="editar(c)">Editar</button>
              <button class="btn-delete" (click)="eliminar(c.id!)">Eliminar</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  `
})
export class ClientesComponent implements OnInit {
  clientes: Cliente[] = [];
  cliente: Cliente = { nombre: '', empresa: '', correo: '' };
  editando = false;

  constructor(private dataService: DataService, private cdr: ChangeDetectorRef) { }

  ngOnInit() {
    this.cargar();
  }

  cargar() {
    this.dataService.getClientes().subscribe(data => {
      this.clientes = data;
      this.cdr.detectChanges();
    });
  }

  guardar() {
    if (this.editando && this.cliente.id) {
      this.dataService.updateCliente(this.cliente.id, this.cliente).subscribe(() => {
        this.cargar();
        this.cancelar();
      });
    } else {
      this.dataService.createCliente(this.cliente).subscribe(() => {
        this.cargar();
        this.cancelar();
      });
    }
  }

  editar(c: Cliente) {
    this.cliente = { ...c };
    this.editando = true;
  }

  eliminar(id: number) {
    if (confirm('¿Eliminar este cliente?')) {
      this.dataService.deleteCliente(id).subscribe(() => this.cargar());
    }
  }

  cancelar() {
    this.cliente = { nombre: '', empresa: '', correo: '' };
    this.editando = false;
  }
}
