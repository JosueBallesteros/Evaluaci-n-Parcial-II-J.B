import { Routes } from '@angular/router';
import { ClientesComponent } from './components/clientes/clientes.component';
import { EmpleadosComponent } from './components/empleados/empleados.component';
import { ProyectosComponent } from './components/proyectos/proyectos.component';
import { TareasComponent } from './components/tareas/tareas.component';
import { ReporteComponent } from './components/reporte/reporte.component';

export const routes: Routes = [
    { path: '', redirectTo: 'clientes', pathMatch: 'full' },
    { path: 'clientes', component: ClientesComponent },
    { path: 'empleados', component: EmpleadosComponent },
    { path: 'proyectos', component: ProyectosComponent },
    { path: 'tareas', component: TareasComponent },
    { path: 'reporte', component: ReporteComponent }
];
