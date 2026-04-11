import { Component, ViewChild, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

// Angular Material
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

// Chart.js e ng2-charts
import { Chart, registerables, ChartConfiguration, ChartType } from 'chart.js';
import { BaseChartDirective, provideCharts, withDefaultRegisterables } from 'ng2-charts';

// Registrazione obbligatoria dei componenti di Chart.js
Chart.register(...registerables);

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatToolbarModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    BaseChartDirective
  ],
  providers: [
    provideCharts(withDefaultRegisterables())
  ],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class Dashboard implements OnInit {
  
  // 1. QUESTA RIGA È FONDAMENTALE: permette di comandare il grafico dall'HTML
  @ViewChild(BaseChartDirective) chart?: BaseChartDirective;

  // Variabili del Form
  capitaleIniziale: number | null = null;
  spesaMensile: number | null = null;
  anniDurata: number | null = null;
  risultatoScritta: string = '';

  // 2. Configurazione Dati del Grafico
  public lineChartData: ChartConfiguration['data'] = {
    datasets: [{
      data: [], 
      label: 'Andamento Capitale (€)',
      backgroundColor: 'rgba(63, 81, 181, 0.2)',
      borderColor: '#3f51b5',
      pointBackgroundColor: '#ff4081',
      fill: 'origin',
      tension: 0.3 // Linea leggermente curva
    }],
    labels: []
  };

  // 3. Opzioni del Grafico (Assi e Responsive)
  public lineChartOptions: ChartConfiguration['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      y: { 
        beginAtZero: true,
        title: { display: true, text: 'Capitale (€)' }
      },
      x: { 
        title: { display: true, text: 'Tempo' }
      }
    },
    plugins: {
      legend: { display: true, position: 'bottom' }
    }
  };

  public lineChartType: ChartType = 'line';

  ngOnInit() {
    // Al caricamento non facciamo nulla, aspettiamo l'input dell'utente
  }

  calcolaOrizzonte() {
    // Validazione
    if (this.capitaleIniziale === null || this.spesaMensile === null || this.anniDurata === null) {
      alert("Daniele, inserisci tutti i dati per il calcolo!");
      return;
    }

    const datiGrafico: number[] = [];
    const etichetteAnni: string[] = [];
    
    let capitaleCorrente = this.capitaleIniziale;
    const spesaAnnuale = this.spesaMensile * 12;

    // Logica di calcolo anno per anno
    for (let anno = 0; anno <= this.anniDurata; anno++) {
      datiGrafico.push(Math.round(capitaleCorrente));
      etichetteAnni.push(`Anno ${anno}`);
      
      capitaleCorrente -= spesaAnnuale;
      
      if (capitaleCorrente < 0) {
        if (anno < this.anniDurata) {
            datiGrafico.push(0);
            etichetteAnni.push(`Anno ${anno + 1}`);
        }
        break; 
      }
    }

    // Aggiornamento dei dati nell'oggetto del grafico
    this.lineChartData.datasets[0].data = datiGrafico;
    this.lineChartData.labels = etichetteAnni;

    // 4. AGGIORNAMENTO FORZATO: Questo ora funzionerà perché abbiamo dichiarato @ViewChild
    setTimeout(() => {
        this.chart?.update();
    }, 100);

    // Messaggio finale
    const anniResistenza = datiGrafico.length - 1;
    if (anniResistenza >= this.anniDurata) {
      this.risultatoScritta = `🎉 Ottimo! Copri l'intero periodo di ${this.anniDurata} anni con un margine residuo.`;
    } else {
      this.risultatoScritta = `⚠️ Attenzione: I risparmi si esauriranno dopo circa ${anniResistenza} anni.`;
    }
  }

  logout() {
    // Qui andrà la logica per tornare al login
    console.log("Eseguo logout...");
  }
}