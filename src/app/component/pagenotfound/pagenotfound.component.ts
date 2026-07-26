import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-pagenotfound',
  templateUrl: './pagenotfound.component.html',
  styleUrls: ['./pagenotfound.component.scss']
})
export class PagenotfoundComponent implements OnInit {
getMsg !: string;

  constructor(
    private _routes : ActivatedRoute
  ) { }

  ngOnInit(): void {
    this.getMsg = this._routes.snapshot.data['msg']
  }

}