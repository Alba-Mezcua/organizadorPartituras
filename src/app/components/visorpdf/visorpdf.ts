import { Component, inject, SecurityContext } from '@angular/core';
import { DomSanitizer, SafeUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-visorpdf',
  imports: [],
  templateUrl: './visorpdf.html',
  styleUrl: './visorpdf.css',
})
export class Visorpdf {
  private domSanitizer = inject(DomSanitizer)
  partitura: string = "partituras/CoroCampanasLeoncavallo.pdf"
  partituraSegura: SafeUrl;
  constructor() {
    // DANGER CAUTION, hacer limpieza de variable
    this.partituraSegura = this.domSanitizer.bypassSecurityTrustResourceUrl(this.partitura)
    //this.partituraSegura = this.domSanitizer.sanitize(SecurityContext.RESOURCE_URL,this.partituraSegura)!
  }

}
