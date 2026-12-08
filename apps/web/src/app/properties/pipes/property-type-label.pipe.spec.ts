import { PROPERTY_TYPES } from '@crexi/shared/models';
import { PropertyTypeLabelPipe } from './property-type-label.pipe';

describe('PropertyTypeLabelPipe', () => {

    const pipe = new PropertyTypeLabelPipe();

    it('capitalizes single-word types', () => {

        expect(pipe.transform('multifamily')).toBe('Multifamily');
        expect(pipe.transform('office')).toBe('Office');

    });

    it('splits snake_case types into words', () => {

        expect(pipe.transform('mixed_use')).toBe('Mixed Use');

    });

    it('produces a non-empty label for every known type', () => {

        PROPERTY_TYPES.forEach((propertyType) => expect(pipe.transform(propertyType)).toMatch(/^[A-Z]/));

    });

});
