import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Ifairs } from 'src/app/model/fair';
import { FairService } from 'src/app/services/fair.service';

@Component({
  selector: 'app-fair-dashboard',
  templateUrl: './fair-dashboard.component.html',
  styleUrls: ['./fair-dashboard.component.scss']
})
export class FairDashboardComponent implements OnInit {
fairsArr: Ifairs[] = []
  constructor(private fairservice: FairService, private routes: ActivatedRoute, private router: Router) { }

  ngOnInit(): void {
    this.getFairs()
  }
  getFairs() {
    this.fairservice.fetchfairs().subscribe({
      next: res => {
        this.fairsArr = res;
        if (this.fairsArr.length > 0 && !this.routes.firstChild) {
          this.router.navigate(
            [this.fairsArr[0].fairId],
            {
              relativeTo: this.routes
            }
          );
        }
      },
      error: err => {
        console.log(err)
      }
    })

  }

}

