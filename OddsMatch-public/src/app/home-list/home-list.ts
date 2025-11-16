import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OddsDataService } from '../odds-data';

// One row of odds in the table
export interface OddsRow {
  market: string;
  boylesports: number;
  paddyPower: number;
  bet365: number;
  best: number;
}

export interface Race {
  race_number: number;    
  name: string;           
  rows: OddsRow[];        
}

@Component({
  selector: 'app-home-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home-list.html',
  providers: [OddsDataService],
})
export class HomeListComponent implements OnInit {

  races: Race[] = [];

  userName = (window as any).currentUserName || 'Guest';
  course = 'Nottingham';
  raceTitle = '1.30pm - 1m 4f - Hcap';
  intro = 'Today at Nottingham: sample card and prices.';

  constructor(private oddsDataService: OddsDataService) {}

  ngOnInit(): void {
    this.getRaces();
  }

  private getRaces(): void {
    this.oddsDataService.getRaces().then((apiData: any) => {
  
      if (!apiData || !Array.isArray(apiData) || apiData.length === 0) {
        return;
      }

      // API returns an array with ONE meeting object:
      const first: any = apiData[0];

      if (first.course)      this.course = first.course;
      if (first.raceTime && first.distance && first.type) {
        this.raceTitle = `${first.raceTime} - ${first.distance} - ${first.type}`;
      }
      if (first.description) this.intro = first.description;

      // Transform horses + markets into Races array that the template expects
      this.races = (first.horses || []).map((h: any) => ({
        race_number: h.number,
        name: h.name,
        rows: (h.markets || []).map((m: any) => ({
          market: m.type,
          boylesports: m.odds?.['Boylesports'],
          paddyPower: m.odds?.['Paddy Power'] ?? m.odds?.['PaddyPower'],
          bet365: m.odds?.['Bet365'],
          best: m.best
        }))
      }));
    }).catch(err => {
      console.error('Error loading races', err);
    });
  }
}
