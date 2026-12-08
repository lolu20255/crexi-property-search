import { HttpInterceptorFn } from '@angular/common/http';

const API_BASE = 'http://localhost:3000';

export const apiInterceptor: HttpInterceptorFn = (req, next) => {

    if (req.url.startsWith('/api')) {

        return next(req.clone({ url: `${API_BASE}${req.url}` }));

    }
    return next(req);

};
