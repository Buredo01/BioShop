import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';
import { AuthGuard } from './auth.guard';


describe('AuthGuard', () => {
  let authGuard: AuthGuard;
  const executeGuard: CanActivateFn = (...guardParameters) => {
    authGuard = TestBed.inject(AuthGuard);
    return authGuard.canActivate();
  };

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
