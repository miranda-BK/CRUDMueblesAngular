import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Servidor } from '../../Servidor/servidor';
import { Muebles } from '../../Entidad/muebles';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-listar',
  imports: [FormsModule, CommonModule],
  templateUrl: './listar.html',
  styleUrl: './listar.css',
})
export class Listar implements OnInit {
  constructor(
    private router: Router,
    private service: Servidor,
  ) {}

  mueble: Muebles = new Muebles();
  muebles!: Muebles[];

  ngOnInit(): void {
    this.listar();
  }

  listar() {
    this.service.listarMuebles().subscribe({
      //next: Emite valores
      next: (data) => {
        //Next se estara ejecutando siempre que el observable emita valores
        this.muebles = data;
      },
      //error: Fallo
      error: (error) => {
        Swal.fire({
          title: 'Oops...',
          text: 'No se pueden cargar los muebles.',
          icon: 'error',
          confirmButtonText: 'Aceptar',
        });
      },
      //complete: Completado
      complete: () => {
        console.log('La peticion de listar ha finalizado.');
      },
    });
  }

  editar(mueble_x: Muebles) {
    Swal.fire({
      title: 'Datos cargados!',
      text: 'Los datos del mueble se cargaron con exito.',
      icon: 'success',
      showConfirmButton: false,
      timer: 2000,
    }).then(() => {
      localStorage.setItem('mueble_key', JSON.stringify(mueble_x));
      this.router.navigate(['editar']);
    });
  }

  eliminar(mueble: Muebles) {
    Swal.fire({
      title: '¿Estas seguro?',
      text: '¡No podras revertir la eliminacion!',
      icon: 'warning',
      showCancelButton: true,
      cancelButtonColor: '#d33',
      confirmButtonColor: '#14f50c',
      confirmButtonText: 'Si, eliminalo!',
    }).then((result) => {
      if (result.isConfirmed) {
        this.service.eliminarMueble(mueble.id).subscribe(() => {
          Swal.fire({
            title: 'Eliminado!',
            text: '¡Tu mueble se ha eliminado!',
            icon: 'success',
          });
          this.listar();
        });
      }
    });
  }

  muebleEncontrado: Muebles = new Muebles();
  buscarPorTipo(tipo: string) {
    if (tipo.trim() == '') {
      this.muebleEncontrado.id = 0;
    } else {
      this.service.buscarPorTipo(tipo).subscribe((data) => {
        this.muebleEncontrado = data;
      });
    }
  }

  buscarPorArea(area: string) {
    if (area.trim() == '') {
      this.listar();
    } else {
      this.service.buscarPorArea(area).subscribe((data) => {
        this.muebles = data;
      });
    }
  }
}
