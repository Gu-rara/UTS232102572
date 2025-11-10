import { Component } from '@angular/core';
import { Header } from '../header/header';
import { Sidebar } from '../sidebar/sidebar';
import { Contacts } from '../contacts/contacts';
import { Footer } from '../footer/footer';

@Component({
  selector: 'app-ecommerce',
  imports: [Header, Sidebar, Contacts, Footer],
  templateUrl: './ecommerce.html',
  styleUrl: './ecommerce.css',
})
export class Ecommerce {

}
