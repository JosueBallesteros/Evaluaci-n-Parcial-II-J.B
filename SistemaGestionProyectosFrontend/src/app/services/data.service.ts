import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

const API_URL = 'http://localhost:5400/api';

export interface Cliente {
    id?: number;
    nombre: string;
    empresa: string;
    correo: string;
}

export interface Empleado {
    id?: number;
    nombre: string;
    cargo: string;
}

export interface Proyecto {
    id?: number;
    nombre: string;
    fechaInicio: string;
    clienteId: number;
    cliente?: Cliente;
}

export interface Tarea {
    id?: number;
    descripcion: string;
    estado: string;
    proyectoId: number;
    empleadoId: number;
    proyecto?: Proyecto;
    empleado?: Empleado;
}

export interface Asignacion {
    nombreEmpleado: string;
    nombreProyecto: string;
    nombreTarea: string;
    estadoTarea: string;
}

@Injectable({ providedIn: 'root' })
export class DataService {
    constructor(private http: HttpClient) { }

    // Clientes
    getClientes(): Observable<Cliente[]> {
        return this.http.get<Cliente[]>(`${API_URL}/clientes`);
    }
    createCliente(cliente: Cliente): Observable<Cliente> {
        return this.http.post<Cliente>(`${API_URL}/clientes`, cliente);
    }
    updateCliente(id: number, cliente: Cliente): Observable<Cliente> {
        return this.http.put<Cliente>(`${API_URL}/clientes/${id}`, cliente);
    }
    deleteCliente(id: number): Observable<void> {
        return this.http.delete<void>(`${API_URL}/clientes/${id}`);
    }

    // Empleados
    getEmpleados(): Observable<Empleado[]> {
        return this.http.get<Empleado[]>(`${API_URL}/empleados`);
    }
    createEmpleado(empleado: Empleado): Observable<Empleado> {
        return this.http.post<Empleado>(`${API_URL}/empleados`, empleado);
    }
    updateEmpleado(id: number, empleado: Empleado): Observable<Empleado> {
        return this.http.put<Empleado>(`${API_URL}/empleados/${id}`, empleado);
    }
    deleteEmpleado(id: number): Observable<void> {
        return this.http.delete<void>(`${API_URL}/empleados/${id}`);
    }

    // Proyectos
    getProyectos(): Observable<Proyecto[]> {
        return this.http.get<Proyecto[]>(`${API_URL}/proyectos`);
    }
    createProyecto(proyecto: Proyecto): Observable<Proyecto> {
        return this.http.post<Proyecto>(`${API_URL}/proyectos`, proyecto);
    }
    updateProyecto(id: number, proyecto: Proyecto): Observable<Proyecto> {
        return this.http.put<Proyecto>(`${API_URL}/proyectos/${id}`, proyecto);
    }
    deleteProyecto(id: number): Observable<void> {
        return this.http.delete<void>(`${API_URL}/proyectos/${id}`);
    }

    // Tareas
    getTareas(): Observable<Tarea[]> {
        return this.http.get<Tarea[]>(`${API_URL}/tareas`);
    }
    createTarea(tarea: Tarea): Observable<Tarea> {
        return this.http.post<Tarea>(`${API_URL}/tareas`, tarea);
    }
    updateTarea(id: number, tarea: Tarea): Observable<Tarea> {
        return this.http.put<Tarea>(`${API_URL}/tareas/${id}`, tarea);
    }
    deleteTarea(id: number): Observable<void> {
        return this.http.delete<void>(`${API_URL}/tareas/${id}`);
    }

    // Reportes
    getAsignaciones(): Observable<Asignacion[]> {
        return this.http.get<Asignacion[]>(`${API_URL}/reportes/asignaciones`);
    }
}
