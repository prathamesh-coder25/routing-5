import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Ifairs } from 'src/app/model/fair';
import { FairService } from 'src/app/services/fair.service';

@Component({
  selector: 'app-fair-detail',
  templateUrl: './fair-detail.component.html',
  styleUrls: ['./fair-detail.component.scss']
})
export class FairDetailComponent implements OnInit {
fairsObj!:Ifairs
fairId!:string
  constructor(private fairservice:FairService, private routes:ActivatedRoute) { }

  ngOnInit(): void {
    console.log('snapshot params:', this.routes.snapshot.params);
    this.routes.paramMap.subscribe(res=>{
      this.fairId= res.get('fairsId')!
      if(this.fairId){
        this.fairservice.fetchFairsById(this.fairId).subscribe({
          next:res=>{
            this.fairsObj=res
          },
          error: err=>{
            console.log(err)
          }
        })


      }
    })
  }
}