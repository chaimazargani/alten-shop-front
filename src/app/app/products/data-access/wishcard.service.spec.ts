import { TestBed } from '@angular/core/testing';

import { WishcardService } from './wishcard.service';

describe('WishcardService', () => {
  let service: WishcardService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(WishcardService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
