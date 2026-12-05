import { Component } from '@angular/core';

@Component({
  selector: 'ep-root',
  standalone: true,
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  readonly projectName = 'Experiência Prática';
}
