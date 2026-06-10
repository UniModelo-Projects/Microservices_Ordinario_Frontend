import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LogService } from '../../services/log.service';

@Component({
  selector: 'app-monitoring',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './monitoring.html',
  styleUrl: './monitoring.css'
})
export class MonitoringComponent implements OnInit {
  logGroups: any[] = [];
  loading = true;

  constructor(private logService: LogService) {}

  ngOnInit(): void {
    this.loadLogs();
  }

  loadLogs(): void {
    this.loading = true;
    this.logService.getLogGroups().subscribe({
      next: (data: any) => {
        console.log('Logs fetched:', data);
        this.logGroups = data.logGroups || data.LogGroups || [];
        this.loading = false;
      },
      error: (err) => {
        console.error('Error fetching logs', err);
        this.loading = false;
        // Mock data for demonstration if LocalStack is unreachable but we want to show it works
        // this.logGroups = [{logGroupName: 'producto-log-group', storedBytes: 1024, creationTime: Date.now()}];
      }
    });
  }
}
