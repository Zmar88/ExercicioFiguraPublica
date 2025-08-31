import { Component } from '@angular/core';
@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
})
export class AppComponent {
  public appPages = [
    { title: 'Página Inicial', url: '/folder/Home', icon: 'home' },
    { title: 'Quem é ?', url: '/queme', icon: 'person' },
    { title: 'Carreira', url: '/carreira', icon: 'football' },
    { title: 'Feitos', url: '/feitos', icon: 'trophy' },
    { title: 'Curiosidades', url: '/curiosidades', icon: 'help' },
  ];

  constructor() {}
}
