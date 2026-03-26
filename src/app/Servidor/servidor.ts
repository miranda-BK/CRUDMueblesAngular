import { HttpClient, HttpResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Muebles } from '../Entidad/muebles';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Servidor {
  constructor(private http: HttpClient) {}

  url = 'http://localhost:8003/Muebles/';

  listarMuebles() {
    return this.http.get<Muebles[]>(this.url + 'listar');
  }

  buscarMueble(id: number) {
    return this.http.get<Muebles>(this.url + 'buscar/' + id);
  }
  //HttpResponse se usa para obtener la respuesta http completa (status, headers, body)
  //any es un tipo de dato indefinido
  guardarMueble(mueble: Muebles): Observable<HttpResponse<any>> {
    return this.http.post<any>(this.url + 'guardar', mueble, {
      //Nos permite acceder al estatus y a la cabecera de la respuesta
      observe: 'response',
      //Le dice a Angular que puede recibir un String pero tiene que tratarlo con JSON
      responseType: 'text' as 'json',
    });
  }

  editarMueble(mueble: Muebles): Observable<HttpResponse<any>> {
    return this.http.put<any>(this.url + 'editar', mueble, {
      observe: 'response',
      responseType: 'text' as 'json',
    });
  }

  eliminarMueble(id: number): Observable<HttpResponse<String>> {
    return this.http.delete<String>(this.url + 'eliminar/' + id, {
      observe: 'response',
      responseType: 'text' as 'json',
    });
  }

  buscarPorTipo(tipo: string) {
    return this.http.get<Muebles>(this.url + 'buscar-tipo/' + tipo);
  }

  buscarPorArea(area: string) {
    return this.http.get<Muebles[]>(this.url + 'buscar-area?area=' + area);
  }
}

// Componentes: 
// 1.Medicos: listarM, guardarM, editarM
// 2.Hospitales: listarH, guardarH, editarH