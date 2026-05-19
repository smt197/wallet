import { Component, signal } from '@angular/core';

export interface Transaction {
  id: number;
  libelle: string;
  montant: Number;
  motif: string;
  type: String[];
  categorie: String[];
}

@Component({
  selector: 'app-transaction',
  imports: [],
  standalone: true,
  templateUrl: './transaction.component.html',
  styleUrl: './transaction.component.css',
})
export class TransactionComponent {
  titre = 'Liste des Transactions';

  color = true
  contraire = true;

  alert = '';

  transactions = signal<Transaction[]>([
    {
      id: 1,
      libelle: 'Achat de café',
      montant: 1000,
      motif: 'Consommation',
      type: ['CREDIT'],
      categorie: ['NOURRITURE'],
    },
    {
      id: 2,
      libelle: 'Virement de salaire',
      montant: 500000,
      motif: 'Salaire',
      type: ['DEBIT'],
      categorie: ['SALAIRE'],
    },
    {
      id: 3,
      libelle: 'Voyage à Paris',
      montant: 20000,
      motif: 'Voyage',
      type: ['DEBIT'],
      categorie: ['TRANSPORT'],
    },
    {
      id: 4,
      libelle: 'Achat de livre',
      montant: 5000,
      motif: 'Loisir',
      type: ['CREDIT'],
      categorie: ['SALARIE'],
    },
    {
      id: 5,
      libelle: 'Dîner au restaurant',
      montant: 15000,
      motif: 'Sortie',
      type: ['DEBIT'],
      categorie: ['NOURRITURE'],
    },
  ]);

  afficheAlert() {
    this.alert = 'Attention !';
  }
}
