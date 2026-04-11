import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; // Per usare direttive come *ngIf
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms'; // Per i form
import { AuthService } from '../../services/auth';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true, // Indica che il componente si gestisce i suoi import
  imports: [CommonModule, ReactiveFormsModule], 
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  loginForm: FormGroup;

  constructor(
    private fb: FormBuilder, 
    private auth: AuthService,
    private router: Router
  ) {
    // Definiamo cosa ci aspettiamo dal form HTML
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  // Questa funzione viene chiamata quando clicchi sul bottone nel file HTML
  /* onSubmit() {
    if (this.loginForm.valid) {
      this.auth.login(this.loginForm.value).subscribe({
        next: (res: any) => {
          console.log('Login successo!', res);
          localStorage.setItem('token', res.token); // Salviamo il pass per le altre pagine
          alert('Login effettuato con successo!');
          // Qui aggiungeremo il salto alla dashboard: this.router.navigate(['/dashboard']);
        },
        error: (err) => {
          console.error(err);
          alert('Errore: Credenziali sbagliate o server non raggiungibile');
        }
      });
    }
  } */

    onSubmit() {
  // Per ora ignoriamo il database e saltiamo alla dashboard
  console.log('Accesso statico...');
  this.router.navigate(['/dashboard']);
}
}