import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Paginated, PropertySummary } from '@crexi/shared/models';
import { Observable } from 'rxjs';
import { PropertySearchQuery } from './property-search-query.model';

const PROPERTIES_URL = '/api/properties';

@Injectable({ providedIn: 'root' })
export class PropertiesApiService {

    private readonly http = inject(HttpClient);

    search (query: PropertySearchQuery): Observable<Paginated<PropertySummary>> {

        return this.http.get<Paginated<PropertySummary>>(PROPERTIES_URL, { params: toSearchParams(query) });

    }

}

function toSearchParams (query: PropertySearchQuery): HttpParams {

    return new HttpParams({ fromObject: { page: query.page, pageSize: query.pageSize } });

}
