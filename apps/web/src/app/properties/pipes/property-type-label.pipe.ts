import { Pipe, PipeTransform } from '@angular/core';
import { PropertyType } from '@crexi/shared/models';

/** Turns a property type code into a display label, e.g. 'mixed_use' becomes 'Mixed Use'. */
export function formatPropertyType (propertyType: PropertyType): string {

    const words = propertyType.split('_');
    return words.map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');

}

@Pipe({ name: 'propertyTypeLabel' })
export class PropertyTypeLabelPipe implements PipeTransform {

    transform (propertyType: PropertyType): string {

        return formatPropertyType(propertyType);

    }

}
