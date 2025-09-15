import { HttpInterceptorFn } from '@angular/common/http';
import { delay } from 'rxjs/operators';

export const latencyInterceptor: HttpInterceptorFn = (req, next) => next(req).pipe(delay(900)); // tweak to taste (e.g. 250–500ms)
