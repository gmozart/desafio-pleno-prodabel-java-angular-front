// metricas.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgxChartsModule } from '@swimlane/ngx-charts';
import { MetricasService, AtendimentoPorBairroDTO } from '../../shared/services/metricas.service';

@Component({
  selector: 'app-metricas',
  standalone: true,
  imports: [CommonModule, NgxChartsModule],
  templateUrl: './metricas.component.html',
  styleUrls: ['./metricas.component.scss'],
})
export class MetricasComponent implements OnInit {
  atendimentos: AtendimentoPorBairroDTO[] = [];
  view: [number, number] = [700, 400];

  // opções do gráfico
  showXAxis = true;
  showYAxis = true;
  gradient = false;
  showLegend = true;
  showXAxisLabel = true;
  xAxisLabel = 'Bairro';
  showYAxisLabel = true;
  yAxisLabel = 'Quantidade';

  colorScheme = {
    domain: ['#5AA454', '#A10A28', '#C7B42C', '#AAAAAA'],
  };

  constructor(private metricasService: MetricasService) {}

  ngOnInit(): void {
    this.metricasService
      .atendimentosPorBairro()
      .subscribe((data) => (this.atendimentos = data));
  }
}
