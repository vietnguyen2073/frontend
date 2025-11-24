import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
// Import HeaderBarComponent
import { HeaderBarComponent } from './share/header-bar/header-bar.component'; 

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HeaderBarComponent], // Thêm vào imports
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'ui_shop_web_app';
}