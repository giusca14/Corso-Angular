import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { FormGroup, FormControl } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-dialog',
  imports: [ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  templateUrl: './dialog.html',
  styleUrl: './dialog.css',
})

export class Dialog {

  form: FormGroup

  constructor( 
    public dialogRef: MatDialogRef<Dialog>, 
    @Inject(MAT_DIALOG_DATA) public data: any 
  ) {

  this.form = new FormGroup({ 
    nome: new FormControl(this.data.nome), 
    cognome: new FormControl(this.data.cognome), 
    email: new FormControl(this.data.email), 
    colore: new FormControl(this.data.colore), 
    descrizione: new FormControl(this.data.descrizione) 
  });
}

  salva(){
    this.dialogRef.close(this.form.value)
  }

  annulla(){
    this.dialogRef.close()
  }
}
