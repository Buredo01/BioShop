import { Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'app-dialog',
  template: `
    <h1>Sikeres termék hozzáadás</h1>
    <p>Ez a dialógus sikeres termék hozzáadás esetén jelenik meg!</p>
  `,
})
export class DialogComponent {
  constructor(public dialog: MatDialog) {}

  openDialog() {
    this.dialog.open(DialogComponent);
  }
}
