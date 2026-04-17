import { Component, OnInit } from '@angular/core';
import { AlertController, LoadingController, ToastController } from '@ionic/angular';
import { InventoryService } from '../../services/inventory.service';
import { InventoryItem } from '../../models/inventory.model';

@Component({
  selector: 'app-list-search',
  templateUrl: './list-search.page.html',
  styleUrls: ['./list-search.page.scss']
})
export class ListSearchPage implements OnInit {
  items: InventoryItem[] = [];
  filteredItems: InventoryItem[] = [];
  searchQuery: string = '';
  isLoading: boolean = false;

  constructor(
    private inventoryService: InventoryService,
    private alertController: AlertController,
    private loadingController: LoadingController,
    private toastController: ToastController
  ) {}

  ngOnInit(): void {
    this.loadItems();
  }

  async loadItems(): Promise<void> {
    this.isLoading = true;
    const loading = await this.loadingController.create({
      message: 'Loading inventory...',
      spinner: 'crescent'
    });
    await loading.present();

    this.inventoryService.getAllItems().subscribe({
      next: async (data) => {
        this.items = data;
        this.filteredItems = data;
        this.isLoading = false;
        await loading.dismiss();
      },
      error: async (error) => {
        this.isLoading = false;
        await loading.dismiss();
        this.showToast(`Error loading items: ${error.message}`, 'danger');
      }
    });
  }

  onSearch(event: any): void {
    const query = event.detail.value?.toString().trim() || '';
    this.searchQuery = query;

    if (!query) {
      this.filteredItems = this.items;
      return;
    }

    const exactMatch = this.items.find(
      item => item.item_name.toLowerCase() === query.toLowerCase()
    );

    if (exactMatch) {
      this.filteredItems = [exactMatch];
    } else {
      this.filteredItems = [];
    }

    if (this.filteredItems.length === 0 && query.length > 0) {
      this.showToast('No exact match found for your search.', 'medium');
    }
  }

  async refreshPage(event: CustomEvent): Promise<void> {
    await this.loadItems();
    (event.target as HTMLIonRefresherElement).complete();
  }

  async showHelp(): Promise<void> {
    const alert = await this.alertController.create({
      header: 'Help - List & Search',
      message: `<ul style="text-align: left;">
        <li><strong>View All Items:</strong> Scroll through the list to see all inventory items.</li>
        <li><strong>Search:</strong> Enter an exact item name in the search bar to find a specific item.</li>
        <li><strong>Pull to Refresh:</strong> Pull down on the list to reload all items from the server.</li>
        <li><strong>Featured Items:</strong> Items marked with a star icon are featured items.</li>
      </ul>`,
      buttons: ['OK']
    });
    await alert.present();
  }

  private async showToast(message: string, color: string = 'primary'): Promise<void> {
    const toast = await this.toastController.create({
      message,
      duration: 2500,
      position: 'top',
      color
    });
    await toast.present();
  }

  getStockStatusColor(status: string): string {
    switch (status) {
      case 'In stock':
        return 'success';
      case 'Low stock':
        return 'warning';
      case 'Out of stock':
        return 'danger';
      default:
        return 'medium';
    }
  }

  isFeatured(featured: number): boolean {
    return featured === 1;
  }
}
