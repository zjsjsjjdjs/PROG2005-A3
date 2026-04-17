import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { InventoryItem, InventoryApiResponse, AddItemResponse } from '../models/inventory.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class InventoryService {
  private apiUrl = environment.apiUrl;
  private headers = new HttpHeaders({
    'Content-Type': 'application/json'
  });

  constructor(private http: HttpClient) {}

  getAllItems(): Observable<InventoryItem[]> {
    return this.http.get<InventoryApiResponse[]>(this.apiUrl).pipe(
      map((response: InventoryApiResponse[]) => {
        return response.map(item => this.mapApiResponseToItem(item));
      }),
      catchError(this.handleError)
    );
  }

  getItemByName(name: string): Observable<InventoryItem[]> {
    return this.http.get<InventoryApiResponse[]>(`${this.apiUrl}?item_name=${encodeURIComponent(name)}`).pipe(
      map((response: InventoryApiResponse[]) => {
        return response.map(item => this.mapApiResponseToItem(item));
      }),
      catchError(this.handleError)
    );
  }

  searchItemsByName(name: string): Observable<InventoryItem[]> {
    return this.http.get<InventoryApiResponse[]>(this.apiUrl).pipe(
      map((response: InventoryApiResponse[]) => {
        const filtered = response.filter(item =>
          item.item_name.toLowerCase() === name.toLowerCase()
        );
        return filtered.map(item => this.mapApiResponseToItem(item));
      }),
      catchError(this.handleError)
    );
  }

  addItem(item: InventoryItem): Observable<AddItemResponse> {
    const body = {
      item_name: item.item_name,
      category: item.category,
      quantity: item.quantity,
      price: item.price,
      supplier_name: item.supplier_name,
      stock_status: item.stock_status,
      featured_item: item.featured_item,
      special_note: item.special_note || ''
    };
    return this.http.post<AddItemResponse>(this.apiUrl, body, { headers: this.headers }).pipe(
      catchError(this.handleError)
    );
  }

  updateItem(item: InventoryItem): Observable<AddItemResponse> {
    const body = {
      item_name: item.item_name,
      category: item.category,
      quantity: item.quantity,
      price: item.price,
      supplier_name: item.supplier_name,
      stock_status: item.stock_status,
      featured_item: item.featured_item,
      special_note: item.special_note || ''
    };
    return this.http.put<AddItemResponse>(`${this.apiUrl}/${item.item_id}`, body, { headers: this.headers }).pipe(
      catchError(this.handleError)
    );
  }

  deleteItem(itemId: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${itemId}`).pipe(
      catchError(this.handleError)
    );
  }

  checkItemNameExists(name: string, items: InventoryItem[]): boolean {
    return items.some(item => item.item_name.toLowerCase() === name.toLowerCase());
  }

  private mapApiResponseToItem(response: InventoryApiResponse): InventoryItem {
    return {
      item_id: response.item_id,
      item_name: response.item_name,
      category: response.category,
      quantity: response.quantity,
      price: response.price,
      supplier_name: response.supplier_name,
      stock_status: response.stock_status,
      featured_item: response.featured_item,
      special_note: response.special_note || ''
    };
  }

  private handleError(error: HttpErrorResponse): Observable<never> {
    let errorMessage = 'An unknown error occurred';
    if (error.error instanceof ErrorEvent) {
      errorMessage = `Client Error: ${error.error.message}`;
    } else {
      if (error.error && error.error.message) {
        errorMessage = error.error.message;
      } else if (error.status === 404) {
        errorMessage = 'Item not found';
      } else if (error.status === 409) {
        errorMessage = 'Item with this name already exists';
      } else if (error.status === 400) {
        errorMessage = 'Invalid input data';
      } else {
        errorMessage = `Server Error: ${error.status} - ${error.statusText}`;
      }
    }
    console.error('API Error:', errorMessage, error);
    return throwError(() => new Error(errorMessage));
  }
}
