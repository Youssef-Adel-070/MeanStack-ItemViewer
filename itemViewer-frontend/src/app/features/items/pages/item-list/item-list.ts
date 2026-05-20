import {
  Component,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';
import { CommonModule } from '@angular/common';

import { ItemService } from '../../../../core/services/item';

@Component({
  selector: 'app-item-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './item-list.html',
  styleUrl: './item-list.css'
})
export class ItemListComponent implements OnInit {

  items: any[] = [];

  constructor(
    private itemService: ItemService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadItems();
  }

  loadItems() {
    this.itemService.getItems().subscribe({
      next: (res: any) => {

        this.items = [...res.data];
        this.cdr.detectChanges();

      },
      error: (err) => {
        console.error('Failed to load items:', err);
       }
    });
  }
}
