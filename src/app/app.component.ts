import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TransactionComponent } from './transaction/transaction.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,TransactionComponent],
  templateUrl: './app.component.html',
  standalone:true,
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'wallet';
}
